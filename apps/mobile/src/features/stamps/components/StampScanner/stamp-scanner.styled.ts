import styled from '@emotion/native'
import { CameraView } from 'expo-camera'
import { SafeAreaView } from 'react-native-safe-area-context'

const FRAME_SIZE = 240

export const Wrapper = styled.View(({ theme }) => ({
  flex: 1,
  backgroundColor: theme.color.bg.camera,
}))

export const Camera = styled(CameraView)({
  flex: 1,
})

export const Overlay = styled.View(({ theme }) => ({
  position: 'absolute',
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space[5],
  paddingHorizontal: theme.space[8],
}))

export const Frame = styled.View(({ theme }) => ({
  width: FRAME_SIZE,
  height: FRAME_SIZE,
  borderWidth: 3,
  borderRadius: theme.radius.lg,
  borderColor: theme.color.text.inverse,
}))

export const SheetArea = styled(SafeAreaView)(({ theme }) => ({
  position: 'absolute',
  right: 0,
  bottom: 0,
  left: 0,
  alignItems: 'center',
  padding: theme.space[4],
}))

export const SheetWidth = styled.View(({ theme }) => ({
  width: '100%',
  maxWidth: theme.size.readable,
}))

export const Sheet = styled.View(({ theme }) => ({
  gap: theme.space[3],
  padding: theme.space[5],
}))

export const Row = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space[2],
}))

export const Permission = styled.View(({ theme }) => ({
  flex: 1,
  justifyContent: 'center',
  gap: theme.space[4],
  padding: theme.space[5],
  backgroundColor: theme.color.bg.base,
}))
