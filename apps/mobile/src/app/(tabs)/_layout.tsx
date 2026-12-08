import { useTheme } from '@emotion/react'
import { Tabs } from 'expo-router'
import { CalendarBlank, House, Stamp, User, type IconProps } from 'phosphor-react-native'
import type { ColorValue } from 'react-native'

import { messages } from 'shared/lib/messages'

type TabIconProps = {
  icon: React.ComponentType<IconProps>
  color: ColorValue
  size: number
  isFocused: boolean
}

function TabIcon({ icon: Icon, color, size, isFocused }: TabIconProps) {
  return <Icon color={String(color)} size={size} weight={isFocused ? 'fill' : 'regular'} />
}

export default function TabsLayout() {
  const theme = useTheme()

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.color.text.primary,
        tabBarInactiveTintColor: theme.color.text.tertiary,
        tabBarStyle: {
          backgroundColor: theme.color.bg.base,
          borderTopColor: theme.color.border.subtle,
        },
        headerStyle: { backgroundColor: theme.color.bg.base },
        headerTintColor: theme.color.text.primary,
        headerShadowVisible: false,
        sceneStyle: { backgroundColor: theme.color.bg.base },
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: messages.tabs.home,
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon icon={House} color={color} size={size} isFocused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name='calendar'
        options={{
          title: messages.tabs.calendar,
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon icon={CalendarBlank} color={color} size={size} isFocused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name='stamps'
        options={{
          title: messages.tabs.stamps,
          headerShown: false,
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon icon={Stamp} color={color} size={size} isFocused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name='my'
        options={{
          title: messages.tabs.my,
          tabBarIcon: ({ color, size, focused }) => (
            <TabIcon icon={User} color={color} size={size} isFocused={focused} />
          ),
        }}
      />
    </Tabs>
  )
}
