import './App.css'
import { useRef } from 'react';
import { AppShell, Text, Grid, Button, Group } from '@mantine/core';
import PixiCanvas from './Canvas';
import DrawManager from './DrawManager';

function App() {
  const drawerRef = useRef<DrawManager | null>(null);

  const handleUndo = () => {
    drawerRef.current?.undo();
  };

  const handleRedo = () => {
    drawerRef.current?.redo();
  };

  return (
    <AppShell>
      <AppShell.Main>
         <Grid>
          <Grid.Col span={12} h='5vh'>1</Grid.Col>
          <Grid.Col span={1}>2</Grid.Col>
          <Grid.Col span={10} h='85vh'><PixiCanvas drawerRef={drawerRef}/></Grid.Col>
          <Grid.Col span={1}>4</Grid.Col>
          <Grid.Col span={12} h='8vh'>
            <Group justify='center'>
              <Button variant='filled' onClick={handleUndo}>Undo</Button>
              <Button variant='filled' onClick={handleRedo}>Redo</Button>
            </Group>
          </Grid.Col>          
         </Grid>
      </AppShell.Main>
    </AppShell>
  );
}

export default App
