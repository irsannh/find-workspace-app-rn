import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors } from '../../assets/styles/colors';
import { globalStyles } from '../../assets/styles/globalStyles';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useNavigation } from '@react-navigation/native';

type SuccessScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

export default function Success() {
  const navigation = useNavigation<SuccessScreenNavigationProp>();
  return (
    <View style={styles.container}>
      <View>
        <Image
          source={require('../../assets/images/item_1_a.png')}
          style={styles.image}
        />
        <View style={styles.overlay}>
          <View style={styles.rating}>
            <Image source={require('../../assets/icons/star_white.png')} />
            <Text style={[globalStyles.h5, globalStyles.textWhite]}>
              4.5 / 5
            </Text>
          </View>
          <View style={styles.booked}>
            <Text style={[globalStyles.h5, globalStyles.textWhite]}>
              Booked
            </Text>
          </View>
          <View style={styles.label}>
            <Text style={[globalStyles.h2, globalStyles.textWhite]}>
              Hajime
            </Text>
            <Text style={globalStyles.textWhite}>Pantai Utara No. 90</Text>
          </View>
        </View>
      </View>
      <View style={styles.textContainer}>
        <Text style={[globalStyles.h1, globalStyles.textBlack]}>
          Success Booking
        </Text>
        <Text style={[globalStyles.textCenter, globalStyles.textGrey]}>
          Your space is ready to use for your growing business and life
        </Text>
      </View>
      <TouchableOpacity
        style={styles.detailButton}
        onPress={() => {
          navigation.navigate('Home');
        }}
      >
        <Text style={[globalStyles.h4, globalStyles.textWhite]}>
          Back To Home
        </Text>
        <Image
          source={require('../../assets/icons/arrow_right_white.png')}
          style={styles.icon}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...globalStyles.justifyCenter,
    ...globalStyles.itemsCenter,
    flex: 1,
    backgroundColor: colors.white,
  },
  image: {
    ...globalStyles.cornerXL,
    width: 240,
    height: 320,
    position: 'relative',
  },
  overlay: {
    ...globalStyles.cornerXL,
    width: 240,
    height: 320,
    backgroundColor: colors.transparentBlack,
    position: 'absolute',
  },
  rating: {
    ...globalStyles.itemsCenter,
    ...globalStyles.justifyCenter,
    ...globalStyles.cornerLG,
    backgroundColor: colors.primary,
    padding: 14,
    width: 70,
    height: 70,
    position: 'absolute',
    right: -30,
    top: 30,
  },
  booked: {
    ...globalStyles.itemsCenter,
    ...globalStyles.justifyCenter,
    ...globalStyles.cornerLG,
    backgroundColor: colors.primary,
    padding: 8,
    width: 100,
    height: 50,
    position: 'absolute',
    left: -50,
    bottom: 120,
  },
  label: {
    position: 'absolute',
    bottom: 20,
    left: 20,
  },
  textContainer: {
    ...globalStyles.itemsCenter,
    paddingHorizontal: 76,
    marginVertical: 30,
  },
  icon: {
    marginLeft: 4,
  },
  detailButton: {
    ...globalStyles.flexRow,
    ...globalStyles.itemsCenter,
    ...globalStyles.justifyCenter,
    ...globalStyles.cornerMD,
    backgroundColor: colors.primary,
    padding: 14,
  },
});
