import {
  FlatList,
  ScrollView,
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import { colors } from '../../assets/styles/colors';
import Header from '../components/Header';
import SliderItem from '../components/SliderItem';
import { globalStyles } from '../../assets/styles/globalStyles';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type DetailsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Details'
>;

const slider = [
  require('../../assets/images/item_2_a.png'),
  require('../../assets/images/item_2_b.png'),
  require('../../assets/images/item_2_c.png'),
];

function RenderSlider() {
  return (
    <FlatList
      data={slider}
      keyExtractor={({ index }) => index}
      horizontal
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => <SliderItem image={item} key={item} />}
      style={styles.sliderContainer}
    />
  );
}

function RenderTitle() {
  return (
    <View style={styles.titleContainer}>
      <View>
        <Text style={[globalStyles.textBlack, globalStyles.h1]}>
          Homemade Office
        </Text>
        <Text style={[globalStyles.textGrey]}>Jalan Angga Bekerja No. 10</Text>
      </View>
      <View style={globalStyles.flexRow}>
        <Image source={require('../../assets/icons/star_yellow.png')} />
        <Text style={[globalStyles.textBlack, globalStyles.h3]}>4.5 / 5</Text>
      </View>
    </View>
  );
}

function RenderDescription() {
  return (
    <View style={styles.descriptionContainer}>
      <Text style={[globalStyles.textBlack, globalStyles.h3, styles.title]}>
        About
      </Text>
      <Text style={globalStyles.textGrey}>
        Lorem space curated dolor si amet deep work without distraction from any
        edge si solor. Fiesto si fast charging club and go-getter Internet zonn
        absurb prixomoti anneheil available today.
      </Text>
    </View>
  );
}

function RenderOwner() {
  return (
    <View style={styles.ownerContainer}>
      <Text style={[globalStyles.textBlack, globalStyles.h3, styles.title]}>
        Space Owner
      </Text>
      <View style={[globalStyles.flexRow, globalStyles.itemsCenter]}>
        <Image
          source={require('../../assets/images/profile_2.png')}
          style={styles.ownerImage}
        />
        <View>
          <View style={[globalStyles.flexRow]}>
            <Text>Junebug</Text>
            <Image
              source={require('../../assets/icons/verified_orange.png')}
              style={styles.iconVerified}
            />
          </View>
          <Text style={[globalStyles.font700, globalStyles.textBlack]}>
            @junebug
          </Text>
        </View>
      </View>
    </View>
  );
}

function RenderBookingButton() {
  const navigation = useNavigation<DetailsScreenNavigationProp>();

  return (
    <View style={styles.bookingButtonContainer}>
      <View>
        <Text style={[globalStyles.textPrimary, globalStyles.h1]}>$5.899</Text>
        <Text style={globalStyles.textGrey}>/day</Text>
      </View>
      <TouchableOpacity
        style={styles.buttonContainer}
        onPress={() => {
          navigation.navigate('Booking');
        }}
      >
        <Text style={[globalStyles.textWhite, globalStyles.h3]}>
          Start Booking
        </Text>
        <Image
          source={require('../../assets/icons/arrow_right_white.png')}
          style={styles.iconVerified}
        />
      </TouchableOpacity>
    </View>
  );
}

export default function Details() {
  return (
    <View style={styles.container}>
      <Header
        title="Office Details"
        subtitle="Space available for today"
        showRightButton={true}
      />

      <ScrollView>
        <RenderSlider />
        <RenderTitle />
        <RenderDescription />
        <RenderOwner />
      </ScrollView>
      <RenderBookingButton />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  sliderContainer: {
    paddingHorizontal: 20,
  },
  titleContainer: {
    ...globalStyles.flexRow,
    ...globalStyles.itemsCenter,
    ...globalStyles.justifyBetween,
    marginTop: 24,
    paddingHorizontal: 24,
  },
  title: {
    marginBottom: 10,
  },
  descriptionContainer: {
    marginTop: 24,
    paddingHorizontal: 24,
  },
  ownerContainer: {
    marginTop: 24,
    paddingHorizontal: 24,
  },
  ownerImage: {
    width: 50,
    height: 50,
    marginRight: 12,
  },
  iconVerified: {
    marginLeft: 4,
  },
  bookingButtonContainer: {
    ...globalStyles.flexRow,
    ...globalStyles.justifyBetween,
    padding: 24,
  },
  buttonContainer: {
    ...globalStyles.flexRow,
    ...globalStyles.cornerMD,
    paddingHorizontal: 22,
    paddingVertical: 14,
    backgroundColor: colors.primary,
  },
});
