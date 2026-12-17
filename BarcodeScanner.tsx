import React,{useState} from 'react';
import {View,Text,TouchableOpacity,StyleSheet} from 'react-native';
import {CameraView,useCameraPermissions} from 'expo-camera';
type Props={onScanned:(code:string,type:string)=>void;onCancel:()=>void};
export default function BarcodeScanner({onScanned,onCancel}:Props){
 const [permission,requestPermission]=useCameraPermissions(); const [locked,setLocked]=useState(false);
 if(!permission)return <View style={s.wrap}><Text>Kamera izni kontrol ediliyor…</Text></View>;
 if(!permission.granted)return <View style={s.wrap}><Text style={s.info}>Barkod okumak için kamera izni gerekli.</Text><TouchableOpacity style={s.btn} onPress={requestPermission}><Text style={s.white}>Kamera izni ver</Text></TouchableOpacity><TouchableOpacity onPress={onCancel}><Text>Vazgeç</Text></TouchableOpacity></View>;
 return <View style={s.wrap}><Text style={s.title}>Barkod okut</Text><Text style={s.info}>Barkodu çerçevenin içine yerleştir.</Text><View style={s.camera}><CameraView style={StyleSheet.absoluteFill} facing="back" barcodeScannerSettings={{barcodeTypes:['ean13','ean8','upc_a','upc_e','code128','code39','qr']}} onBarcodeScanned={locked?undefined:({data,type})=>{setLocked(true);onScanned(data,type);}}/></View><TouchableOpacity style={s.btn} onPress={()=>setLocked(false)}><Text style={s.white}>Tekrar tara</Text></TouchableOpacity><TouchableOpacity onPress={onCancel}><Text>Geri dön</Text></TouchableOpacity></View>;
}
const s=StyleSheet.create({wrap:{gap:12},title:{fontSize:23,fontWeight:'900',color:'#17324F'},info:{fontSize:13,color:'#65778A'},camera:{height:360,overflow:'hidden',borderRadius:18,backgroundColor:'#111'},btn:{backgroundColor:'#1767A5',padding:15,borderRadius:12,alignItems:'center'},white:{color:'#fff',fontWeight:'800'}});