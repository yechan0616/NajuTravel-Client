import { useTheme } from '@emotion/react'
import { NativeTabs } from 'expo-router/native-tabs'

import { stampMessages } from 'features/stamps'
import { messages } from 'shared/lib/messages'

// Native UITabBar: iOS 26+ draws it with Liquid Glass and shrinks it while scrolling down.
export default function TabsLayout() {
  const theme = useTheme()

  return (
    <NativeTabs minimizeBehavior='onScrollDown' tintColor={theme.color.brand.primary}>
      <NativeTabs.Trigger name='index'>
        <NativeTabs.Trigger.Label>{messages.tabs.home}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'house', selected: 'house.fill' }} md='home' />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name='calendar'>
        <NativeTabs.Trigger.Label>{messages.tabs.calendar}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf='calendar' md='calendar_month' />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name='stamps'>
        <NativeTabs.Trigger.Label>{messages.tabs.stamps}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf={{ default: 'seal', selected: 'seal.fill' }} md='approval' />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name='scan' prominent>
        <NativeTabs.Trigger.Label>{stampMessages.scan.open}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf='qrcode.viewfinder' md='qr_code_scanner' />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name='my'>
        <NativeTabs.Trigger.Label>{messages.tabs.my}</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf={{ default: 'person.crop.circle', selected: 'person.crop.circle.fill' }}
          md='account_circle'
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  )
}
