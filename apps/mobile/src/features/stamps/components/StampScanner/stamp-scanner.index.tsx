import { useCameraPermissions, type BarcodeScanningResult } from 'expo-camera'
import * as Haptics from 'expo-haptics'
import { useFocusEffect, useIsFocused, useRouter } from 'expo-router'
import { useCallback, useRef, useState } from 'react'
import { ActivityIndicator, Linking } from 'react-native'

import { ApiError } from 'shared/api/client'
import { problemMessage } from 'shared/lib/messages'
import { Button } from 'shared/ui/Button/button.index'
import { Glass } from 'shared/ui/Glass/glass.index'
import { Text } from 'shared/ui/Text/text.index'

import { useCollectStamp } from '../../api/stamp-queries'
import { stampMessages } from '../../lib/messages'
import { parseStampCode } from '../../lib/qr'

import * as S from './stamp-scanner.styled'

type ScanResult =
  | { kind: 'collecting' }
  | { kind: 'collected'; isNew: boolean; name: string }
  | { kind: 'invalid' }
  | { kind: 'failed'; message: string }

const BARCODE_SETTINGS = { barcodeTypes: ['qr' as const] }
const text = stampMessages.scan

const titleOf = (result: Exclude<ScanResult, { kind: 'collecting' }>) => {
  if (result.kind === 'collected') return result.isNew ? text.newTitle : text.againTitle
  if (result.kind === 'invalid') return text.invalidTitle
  return text.failedTitle
}

type ResultPanelProps = {
  result: ScanResult | null
  onRetry: () => void
  onClose: () => void
}

function ResultPanel({ result, onRetry, onClose }: ResultPanelProps) {
  if (result === null) return <Button label={text.done} variant='glass' onPress={onClose} isFull />
  if (result.kind === 'collecting') {
    return (
      <S.Row>
        <ActivityIndicator />
        <Text>{text.collecting}</Text>
      </S.Row>
    )
  }
  return (
    <>
      <Text variant='title3' isCentered accessibilityRole='alert'>
        {titleOf(result)}
      </Text>
      {result.kind === 'collected' && (
        <Text tone='brand' weight='semibold' isCentered>
          {result.name}
        </Text>
      )}
      {result.kind === 'failed' && (
        <Text tone='secondary' isCentered>
          {result.message}
        </Text>
      )}
      <S.Row>
        <Button label={text.again} variant='glass' onPress={onRetry} />
        <Button label={text.done} onPress={onClose} />
      </S.Row>
    </>
  )
}

export function StampScanner() {
  const router = useRouter()
  const [permission, requestPermission] = useCameraPermissions()
  const [result, setResult] = useState<ScanResult | null>(null)
  const isLocked = useRef(false)
  const collect = useCollectStamp()
  const isFocused = useIsFocused()

  // Tabs stay mounted: start fresh each time the tab is opened again.
  useFocusEffect(
    useCallback(() => {
      isLocked.current = false
      setResult(null)
    }, []),
  )

  const close = () => router.navigate('/')

  const handleScanned = ({ data }: BarcodeScanningResult) => {
    if (isLocked.current) return
    isLocked.current = true
    const code = parseStampCode(data)
    if (!code) {
      setResult({ kind: 'invalid' })
      return
    }
    setResult({ kind: 'collecting' })
    collect.mutate(code, {
      onSuccess: (collected) => {
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
        setResult({ kind: 'collected', isNew: collected.isNew, name: collected.stamp.name })
      },
      onError: (error) => {
        void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
        setResult({
          kind: 'failed',
          message: problemMessage(error instanceof ApiError ? error.code : 'INTERNAL_ERROR'),
        })
      },
    })
  }

  const handleRetry = () => {
    setResult(null)
    isLocked.current = false
  }

  if (!permission || !isFocused) return <S.Wrapper />

  if (!permission.granted) {
    return (
      <S.Permission>
        <Text variant='title3' isCentered>
          {text.permissionTitle}
        </Text>
        <Text tone='secondary' isCentered>
          {text.permissionBody}
        </Text>
        {permission.canAskAgain ? (
          <Button label={text.permissionAllow} onPress={() => void requestPermission()} isFull />
        ) : (
          <Button
            label={text.permissionSettings}
            onPress={() => void Linking.openSettings()}
            isFull
          />
        )}
        <Button label={text.done} variant='glass' onPress={close} isFull />
      </S.Permission>
    )
  }

  return (
    <S.Wrapper>
      <S.Camera
        facing='back'
        barcodeScannerSettings={BARCODE_SETTINGS}
        onBarcodeScanned={result ? undefined : handleScanned}
      />
      <S.Overlay pointerEvents='box-none'>
        <S.Frame />
        <Text tone='inverse' isCentered>
          {text.guide}
        </Text>
      </S.Overlay>
      <S.SheetArea edges={['bottom', 'left', 'right']} pointerEvents='box-none'>
        <S.SheetWidth>
          <Glass>
            <S.Sheet>
              <ResultPanel result={result} onRetry={handleRetry} onClose={close} />
            </S.Sheet>
          </Glass>
        </S.SheetWidth>
      </S.SheetArea>
    </S.Wrapper>
  )
}
