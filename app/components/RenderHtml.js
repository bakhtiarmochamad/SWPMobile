
import React from 'react';
import styles from '../../style/styles';
import HTMLView from 'react-native-htmlview';
import colors from '../../style/colors';

function RenderHtml({ value}) {
  return (
    <HTMLView stylesheet={{
        p: { fontFamily: fonts.regular,color:colors.black_primary, paddingBottom: 0, paddingTop: 0 },
        b: { fontFamily: fonts.semibold,color:colors.black_primary },
        strong: { fontFamily: fonts.semibold,color:colors.black_primary },
        h1: { fontFamily: fonts.bold, fontSize: 24,color:colors.black_primary },
        h2: { fontFamily: fonts.bold, fontSize: 20,color:colors.black_primary },
        h3: { fontFamily: fonts.bold, fontSize: 18,color:colors.black_primary },
        h4: { fontFamily: fonts.bold, fontSize: 16,color:colors.black_primary },
        h5: { fontFamily: fonts.bold, fontSize: 14,color:colors.black_primary },
        h6: { fontFamily: fonts.bold, fontSize: 12,color:colors.black_primary },
      }} value={value}/>
  );
}

export default RenderHtml;