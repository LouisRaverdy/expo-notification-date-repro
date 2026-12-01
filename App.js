import * as Notifications from 'expo-notifications';
import { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';

Notifications.setNotificationHandler({
	handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false })
});

export default function App() {
	const [log, setLog] = useState('');

	useEffect(() => {
		const subscription = Notifications.addNotificationReceivedListener(({ date }) => {
			setLog(`date: ${date}\nDate.now(): ${Date.now()}\nnew Date(date): ${new Date(date).toISOString()}`);
		});

		return () => subscription.remove();
	}, []);

	async function send() {
		await Notifications.requestPermissionsAsync();
		await Notifications.setNotificationChannelAsync('default', { name: 'default', importance: Notifications.AndroidImportance.HIGH });
		await Notifications.scheduleNotificationAsync({ content: { title: 'Test' }, trigger: null });
	}

	return (
		<View style={{ flex: 1, justifyContent: 'center', padding: 24 }}>
			<Button title="Send notification" onPress={send} />
			<Text selectable>{log}</Text>
		</View>
	);
}
