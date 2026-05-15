import { Image, StyleSheet, View } from 'react-native';
import { globalStyles } from '../../assets/styles/globalStyles';

type Props = {
  image: any;
};

export default function SliderItem({ image }: Props) {
  return (
    <View style={styles.container}>
      <Image source={image} style={styles.imageBackground} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 40,
  },
  imageBackground: {
    ...globalStyles.cornerXL,
    width: 240,
    height: 320,
  },
});
