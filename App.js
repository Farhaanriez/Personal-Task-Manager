import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import FormScreen from './screens/FormScreen';
import DetailScreen from './screens/DetailScreen';

const Stack = createNativeStackNavigator();

const INITIAL_TASKS = [
  {
    id: '1',
    title: 'Buat Laporan Praktikum',
    description: 'Menyusun laporan praktikum algoritma dan struktur data bab rekursif.',
    category: 'Kuliah',
    isDone: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Olahraga Pagi',
    description: 'Jogging 30 menit keliling komplek, dilanjutkan peregangan 10 menit.',
    category: 'Pribadi',
    isDone: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Rapat Divisi Acara',
    description: 'Persiapkan rundown untuk rapat koordinasi divisi acara organisasi.',
    category: 'Organisasi',
    isDone: false,
    createdAt: new Date().toISOString(),
  },
];

export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const handleAddTask = (newTask) => {
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };
  const handleToggleDone = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? { ...task, isDone: !task.isDone }
          : task                               
      )
    );
  };
  const handleDeleteTask = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.filter((task) => task.id !== taskId)
    );
  };

  return (
    <NavigationContainer>
      <StatusBar style="light" />

      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#1a1a2e' },
          headerTintColor: '#e94560',
          headerTitleStyle: { fontWeight: '700', fontSize: 18 },
          headerBackTitleVisible: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="Home"
          options={{ title: '📋 Task Manager' }}
        >
          {(props) => (
            <HomeScreen
              {...props}              
              tasks={tasks}           
              onToggleDone={handleToggleDone}   
              onDeleteTask={handleDeleteTask}   
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Form"
          options={{ title: '➕ Tambah Tugas' }}
        >
          {(props) => (
            <FormScreen {...props} onAddTask={handleAddTask} />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Detail"
          options={{ title: '📄 Detail Tugas' }}
          component={DetailScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}