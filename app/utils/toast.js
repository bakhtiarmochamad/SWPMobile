import { Platform } from "react-native";
import Toast from "react-native-toast-message";
import fonts from "../../style/fonts";


export const showToast = (
  type,
  title,
  description
) => {
  Toast.show({
    type,
    text1: title,
    text2: description,
    text1Style: {
      fontSize: 14,
      fontWeight: undefined,
      fontFamily: fonts.semibold,
    },
    text2Style: {
      fontSize: 12,
      fontWeight: undefined,
      fontFamily: fonts.regular,
    },
    topOffset: Platform.OS === "ios" ? 64 : 52,
  });
};
