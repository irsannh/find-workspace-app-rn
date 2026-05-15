import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { globalStyles } from '../../assets/styles/globalStyles';
import { colors } from '../../assets/styles/colors';

type Props = {
  onPress: () => void;
};

export default function CardDetail({ onPress }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.leftContainer}>
        <Image
          style={styles.thumbnail}
          source={require('../../assets/images/item_2_a.png')}
        />
        <View>
          <Text style={[globalStyles.h2, globalStyles.textBlack]}>
            IndoorWorks
          </Text>
          <View style={[globalStyles.flexRow, globalStyles.itemsCenter]}>
            <Image
              style={styles.icon}
              source={require('../../assets/icons/star_yellow.png')}
            />
            <Text style={[globalStyles.h5, globalStyles.textBlack]}>
              4.5 / 5
            </Text>
          </View>
        </View>
      </View>
      <TouchableOpacity onPress={onPress}>
        <Text style={[globalStyles.h4, globalStyles.textPrimary]}>Details</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...globalStyles.flexRow,
    ...globalStyles.itemsCenter,
    ...globalStyles.justifyBetween,
    ...globalStyles.cornerLG,
    paddingVertical: 10,
    paddingLeft: 10,
    paddingRight: 24,
    borderWidth: 1,
    borderColor: colors.greyContainer,
  },
  leftContainer: {
    ...globalStyles.flexRow,
    ...globalStyles.itemsCenter,
  },
  thumbnail: {
    ...globalStyles.cornerSM,
    width: 70,
    height: 70,
    marginRight: 12,
  },
  icon: {
    height: 20,
    width: 20,
    marginRight: 4,
  },
});
