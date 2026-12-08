import { useCameraPermissions, type BarcodeScanningResult } from 'expo-camera'
import * as Haptics from 'expo-haptics'
import { useRouter } from 'expo-router'
import { useRef, useState } from 'react'
import { ActivityIndicator, Linking } from 'react-native'

import { ApiError } from 'shared/api/client'
import { problemMessage } from 'shared/lib/messages'
import { Button } from 'shared/ui/Button/button.index'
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

export function StampScanner() {
  const router = useRouter()
  const [permission, requestPermission] = useCameraPermissions()
  const [result, setResult] = useState<ScanResult | null>(null)
  const isLocked = useRef(false)
  const collect = useCollectStamp()
  const text = stampMessages.scan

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

  if (!permission) return <S.Wrapper />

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
        <Button label={text.done} variant='secondary' onPress={() => router.back()} isFull />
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
      <S.Sheet>
        {result === null && (
          <Button label={text.done} variant='secondary' onPress={() => router.back()} isFull />
        )}
        {result?.kind === 'collecting' && (
          <S.Row>
            <ActivityIndicator />
            <Text>{text.collecting}</Text>
          </S.Row>
        )}
        {result && result.kind !== 'collecting' && (
          <>
            <Text variant='title3' isCentered accessibilityRole='alert'>
              {result.kind === 'collected' && (result.isNew ? text.newTitle : text.againTitle)}
              {result.kind === 'invalid' && text.invalidTitle}
              {result.kind === 'failed' && text.failedTitle}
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
              <Button label={text.again} variant='secondary' onPress={handleRetry} />
              <Button label={text.done} onPress={() => router.back()} />
            </S.Row>
          </>
        )}
      </S.Sheet>
    </S.Wrapper>
  )
}
