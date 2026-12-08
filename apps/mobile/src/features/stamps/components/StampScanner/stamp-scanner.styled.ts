import styled from '@emotion/native'
import { CameraView } from 'expo-camera'

const FRAME_SIZE = 240

export const Wrapper = styled.View(({ theme }) => ({
  flex: 1,
  backgroundColor: theme.color.text.primary,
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

export const Sheet = styled.View(({ theme }) => ({
  gap: theme.space[3],
  padding: theme.space[5],
  paddingBottom: theme.space[10],
  borderTopLeftRadius: theme.radius.lg,
  borderTopRightRadius: theme.radius.lg,
  backgroundColor: theme.color.bg.base,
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
