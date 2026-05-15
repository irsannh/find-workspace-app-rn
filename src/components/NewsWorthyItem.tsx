import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { globalStyles } from '../../assets/styles/globalStyles';
import { colors } from '../../assets/styles/colors';

type Props = {
  title: string;
  address: string;
  price: string;
  image: any;
  onPress: () => void;
};

export default function NewsWorthyItem({
  title,
  address,
  price,
  image,
  onPress,
}: Props) {
  return (
    <View style={styles.container}>
      <Image source={image} style={styles.imageBackground} />
      <View style={styles.contentContainer}>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{price}</Text>
        </View>
        <View>
          <Text style={[globalStyles.h2, globalStyles.textWhite]}>{title}</Text>
          <Text style={[globalStyles.textWhite, globalStyles.font400]}>
            {address}
          </Text>
        </View>
      </View>
      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Image source={require('../../assets/icons/arrow_right_white.png')} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 40,
    marginBottom: 24,
  },
  imageBackground: {
    ...globalStyles.cornerXL,
    width: 240,
    height: 320,
    position: 'relative',
  },
  contentContainer: {
    ...globalStyles.justifyBetween,
    ...globalStyles.cornerXL,
    backgroundColor: colors.transparentBlack,
    position: 'absolute',
    width: 240,
    height: 320,
    padding: 20,
  },
  priceContainer: {
    ...globalStyles.cornerXS,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: colors.secondary,
    alignSelf: 'flex-end',
  },
  price: {
    ...globalStyles.textPrimary,
    ...globalStyles.font600,
  },
  button: {
    ...globalStyles.justifyCenter,
    ...globalStyles.itemsCenter,
    width: 40,
    height: 40,
    backgroundColor: colors.primary,
    borderRadius: 40,
    position: 'absolute',
    zIndex: 2,
    bottom: 24,
    right: -20,
  },
});
