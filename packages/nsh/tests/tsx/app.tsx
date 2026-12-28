import { Heroicon } from "heroicons-animated-nsh";
import { mount, signal, Text, View } from "nsh";

const App = () => {
  const done = signal(false);
  return (
    <View>
      <Heroicon
        icon="arrow-path"
        size={20}
        strokeWidth={2}
        color="#e11d48"
        label="Refresh"
      />
      <Heroicon
        icon="globe-alt"
        state={done() ? "done" : "idle"}
        label="Globe"
      />
      <Text onPress={() => done.set(true)}>Finish</Text>
    </View>
  );
};

mount(() => <App />);
