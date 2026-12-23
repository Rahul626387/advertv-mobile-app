import React from 'react';
import {View,Text,StyleSheet} from 'react-native';
import ScreenShell from '../components/ScreenShell';
import ActionButton from '../components/ActionButton';
import {colors} from '../theme';

export default function OfflineScreen({navigation}) {
 return <ScreenShell title="Connection unavailable" subtitle="AdverTV cannot reach your server">
  <View style={styles.card}>
   <Text style={styles.icon}>⌁</Text>
   <Text style={styles.heading}>You are offline</Text>
   <Text style={styles.body}>Check the network connection and make sure the Node.js server is running. The app can retry when the connection is restored.</Text>
   <ActionButton title="Retry connection" onPress={()=>navigation.replace('DeviceConnection')}/>
  </View>
 </ScreenShell>;
}
const styles=StyleSheet.create({
 card:{backgroundColor:colors.panel,borderWidth:1,borderColor:colors.border,borderRadius:18,padding:32,maxWidth:650,width:'100%',alignSelf:'center',alignItems:'center'},
 icon:{fontSize:48,color:colors.red},
 heading:{fontSize:24,fontWeight:'800',color:colors.text,marginTop:12},
 body:{fontSize:15,color:colors.muted,lineHeight:24,textAlign:'center',marginVertical:14}
});
