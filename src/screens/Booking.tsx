import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Header from '../components/Header';
import { colors } from '../../assets/styles/colors';
import CardDetail from '../components/CardDetail';
import { globalStyles } from '../../assets/styles/globalStyles';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import InputText from '../components/InputText';

type BookingScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Booking'
>;

function RenderBookingDetail({ onPress }: { onPress: () => void }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Your Space</Text>
      <CardDetail onPress={onPress} />
    </View>
  );
}

function RenderBookingInformation() {
  const forms = [
    {
      label: 'Total days',
      placeholder: 'Total days',
      icon: require('../../assets/icons/days.png'),
    },
    {
      label: 'Date start at',
      placeholder: 'Date start at',
      icon: require('../../assets/icons/calendar.png'),
    },
    {
      label: 'Complete name',
      placeholder: 'Complete name',
      icon: require('../../assets/icons/user.png'),
    },
    {
      label: 'Phone number',
      placeholder: 'Phone number',
      icon: require('../../assets/icons/phone.png'),
    },
  ];

  return (
    <View style={styles.section}>
      <Text style={[globalStyles.h3, globalStyles.textBlack]}>
        Booking Informations
      </Text>
      <Text style={globalStyles.textGrey}>Ensure data valid can't change</Text>
      {forms.map((form, i) => (
        <InputText
          key={i}
          label={form.label}
          placeholder={form.placeholder}
          icon={form.icon}
        />
      ))}
    </View>
  );
}

function RenderProceedPayment({ onPress }: { onPress: () => void }) {
  return (
    <View style={styles.section}>
      <TouchableOpacity style={styles.proceedButton} onPress={onPress}>
        <Text style={[globalStyles.h4, globalStyles.textWhite]}>
          Proceed to Payment
        </Text>
        <Image
          style={styles.icon}
          source={require('../../assets/icons/arrow_right_white.png')}
        />
      </TouchableOpacity>
      <TouchableOpacity style={styles.termsConditionButton}>
        <Text style={globalStyles.textGrey}>Read Terms & All Conditions</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function Booking() {
  const navigation = useNavigation<BookingScreenNavigationProp>();

  function handlePressDetail() {
    navigation.navigate('Details');
  }

  function handlePressProceed() {
    navigation.navigate('Checkout');
  }

  return (
    <View style={styles.container}>
      <Header
        title="Booking"
        subtitle="Space available for today"
        showRightButton={false}
      />
      <View style={styles.content}>
        <ScrollView>
          <RenderBookingDetail onPress={handlePressDetail} />
          <RenderBookingInformation />
        </ScrollView>
        <View style={styles.bookingContainer}>
          <RenderProceedPayment onPress={handlePressProceed} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    ...globalStyles.h3,
    ...globalStyles.textBlack,
    marginBottom: 12,
  },
  proceedButton: {
    ...globalStyles.flexRow,
    ...globalStyles.itemsCenter,
    ...globalStyles.justifyCenter,
    ...globalStyles.cornerMD,
    backgroundColor: colors.primary,
    padding: 14,
  },
  icon: {
    marginLeft: 4,
  },
  termsConditionButton: {
    ...globalStyles.itemsCenter,
    ...globalStyles.justifyCenter,
    marginTop: 16,
  },
  content: {
    flex: 1,
    ...globalStyles.justifyBetween,
  },
  bookingContainer: {
    paddingTop: 16,
  },
});
