
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   Dimensions,
//   StatusBar,
//   Alert,
//   StyleSheet,
//   Image
// } from 'react-native';
// import { COLORS, FONTS, styles } from './theme';

// const { width } = Dimensions.get('window');

// const RaceControlScreen = () => {
//   const [selectedFalcon, setselectedFalcon] = useState(null);
//   const [raceTime, setRaceTime] = useState(0);
//   const [isRaceActive, setIsRaceActive] = useState(false);
//   const [raceResults, setRaceResults] = useState([]);
//   const [currentPosition, setCurrentPosition] = useState(0);

//   // Mock data for registered falcons (from Realm database)
//   const [falcons, setFalcons] = useState([
//     {
//       id: '1',
//       falconName: 'Thunder Bolt',
//       breed: 'Greyhound',
//       weight: '32kg',
//       dateOfBirth: '2021-03-15',
//       sex: 'Male',
//       spayedNeutered: false,
//       distinguishingMarks: 'White patch on left ear',
//       medicalNotes: 'None',
//       imagePath: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=150',
//       status: 'ready',
//       deviceId: 'COLLAR-01'
//     },
//     {
//       id: '2',
//       falconName: 'Shadow Runner',
//       breed: 'Whippet',
//       weight: '28kg',
//       dateOfBirth: '2022-01-20',
//       sex: 'Female',
//       spayedNeutered: true,
//       distinguishingMarks: 'Black stripe on back',
//       medicalNotes: 'Allergy to wheat',
//       imagePath: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=150',
//       status: 'ready',
//       deviceId: 'COLLAR-02'
//     },
//     {
//       id: '3',
//       falconName: 'Desert Wind',
//       breed: 'Saluki',
//       weight: '30kg',
//       dateOfBirth: '2020-07-10',
//       sex: 'Male',
//       spayedNeutered: false,
//       distinguishingMarks: 'Long curly tail',
//       medicalNotes: 'Regular checkups needed',
//       imagePath: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=150',
//       status: 'ready',
//       deviceId: 'COLLAR-03'
//     }
//   ]);

//   // LORA device network configuration
//   const [trackDevices, setTrackDevices] = useState([
//     { 
//       id: 'gate-1', 
//       name: 'Starting Gate', 
//       type: 'gate', 
//       status: 'ready', 
//       position: 0,
//       distanceFromStart: '0m'
//     },
//     { 
//       id: 'sensor-1', 
//       name: 'Checkpoint 1', 
//       type: 'sensor', 
//       status: 'active', 
//       position: 100,
//       distanceFromStart: '100m'
//     },
//     { 
//       id: 'sensor-2', 
//       name: 'Checkpoint 2', 
//       type: 'sensor', 
//       status: 'active', 
//       position: 200,
//       distanceFromStart: '200m'
//     },
//     { 
//       id: 'sensor-3', 
//       name: 'Checkpoint 3', 
//       type: 'sensor', 
//       status: 'active', 
//       position: 300,
//       distanceFromStart: '300m'
//     },
//     { 
//       id: 'sensor-finish', 
//       name: 'Finish Line', 
//       type: 'sensor', 
//       status: 'active', 
//       position: 400,
//       distanceFromStart: '400m'
//     },
//   ]);

//   // Race configuration
//   const [currentRace, setCurrentRace] = useState({
//     distance: '400m',
//     trackLength: 400,
//     status: 'waiting'
//   });

//   useEffect(() => {
//     let interval;
//     if (isRaceActive && selectedFalcon) {
//       interval = setInterval(() => {
//         setRaceTime(prev => prev + 0.1);
        
//         // Simulate falcon movement based on time
//         const speed = 8; // meters per second
//         const newPosition = Math.min(
//           currentRace.trackLength, 
//           speed * raceTime
//         );
//         setCurrentPosition(newPosition);

//         // Check if falcon reached finish line
//         if (newPosition >= currentRace.trackLength) {
//           finishRace();
//         }
//       }, 100);
//     }
//     return () => clearInterval(interval);
//   }, [isRaceActive, raceTime, selectedFalcon]);

//   const startRace = () => {
//     if (!selectedFalcon) {
//       Alert.alert('No falcon Selected', 'Please select a falcon to start the race');
//       return;
//     }

//     setIsRaceActive(true);
//     setRaceTime(0);
//     setCurrentPosition(0);
    
//     // Update falcon status
//     setFalcons(prev => prev.map(falcon => 
//       falcon.id === selectedFalcon.id 
//         ? { ...falcon, status: 'racing' }
//         : falcon
//     ));

//     Alert.alert('Race Started', `Tracking initiated for ${selectedFalcon.falconName}`);
//   };

//   const finishRace = () => {
//     setIsRaceActive(false);
    
//     const result = {
//       falconId: selectedFalcon.id,
//       falconName: selectedFalcon.falconName,
//       time: raceTime,
//       distance: currentRace.distance,
//       timestamp: new Date().toISOString()
//     };

//     setRaceResults(prev => [...prev, result]);
    
//     // Update falcon status
//     setFalcons(prev => prev.map(falcon => 
//       falcon.id === selectedFalcon.id 
//         ? { ...falcon, status: 'finished' }
//         : falcon
//     ));

//     Alert.alert(
//       'Race Completed', 
//       `${selectedFalcon.falconName} finished in ${raceTime} seconds!`
//     );
//   };

//   const stopRace = () => {
//     setIsRaceActive(false);
//     Alert.alert('Race Stopped', 'Performance data saved');
//   };

//   const selectfalconForRace = (falcon) => {
//     if (isRaceActive) {
//       Alert.alert('Race in Progress', 'Cannot change falcon during active race');
//       return;
//     }
//     setselectedFalcon(falcon);
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'ready': return COLORS.successGreen;
//       case 'racing': return COLORS.cobaltBlue;
//       case 'finished': return COLORS.oasisGreen;
//       case 'inactive': return COLORS.offlineGray;
//       default: return COLORS.warningYellow;
//     }
//   };

//   const RaceOverview = () => (
//     <View style={localStyles.raceOverview}>
//       <Text style={localStyles.sectionTitle}>SINGLE falcon RACE CONTROL</Text>
      
//       {/* Selected falcon Info */}
//       {selectedFalcon ? (
//         <View style={localStyles.selectedFalconInfo}>
//           {/* <Image 
//             source={{ uri: selectedFalcon.imagePath }} 
//             style={localStyles.falconImage}
//             // defaultSource={require('./assets/falconplaceholder.png')}
//           /> */}
//           <View style={localStyles.selectedFalconDetails}>
//             <Text style={localStyles.selectedFalconName}>{selectedFalcon.falconName}</Text>
//             <Text style={localStyles.selectedFalconBreed}>{selectedFalcon.breed} • {selectedFalcon.weight}</Text>
//             <Text style={localStyles.deviceId}>Device: {selectedFalcon.deviceId}</Text>
//           </View>
//         </View>
//       ) : (
//         <Text style={localStyles.nofalconSelected}>No falcon selected for race</Text>
//       )}

//       <View style={localStyles.raceInfo}>
//         <View style={localStyles.raceMainInfo}>
//           <Text style={localStyles.raceName}>Single falcon Time Trial</Text>
//           <Text style={localStyles.raceDetails}>{currentRace.distance} • Straight Track</Text>
//         </View>
//         <View style={localStyles.raceTimer}>
//           <Text style={localStyles.timerText}>
//             {raceTime.toFixed(1)}s
//           </Text>
//           <Text style={localStyles.timerLabel}>Race Time</Text>
//         </View>
//       </View>

//       <View style={localStyles.raceControls}>
//         <TouchableOpacity 
//           style={[
//             localStyles.controlButton, 
//             localStyles.startButton,
//             !selectedFalcon && localStyles.disabledButton
//           ]}
//           onPress={startRace}
//           disabled={isRaceActive || !selectedFalcon}
//         >
//           <Text style={localStyles.controlButtonText}>
//             {isRaceActive ? 'RACE IN PROGRESS' : 'START RACE'}
//           </Text>
//         </TouchableOpacity>
//         <TouchableOpacity 
//           style={[
//             localStyles.controlButton, 
//             localStyles.stopButton,
//             !isRaceActive && localStyles.disabledButton
//           ]}
//           onPress={stopRace}
//           disabled={!isRaceActive}
//         >
//           <Text style={localStyles.controlButtonText}>STOP RACE</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );

//   const TrackMap = () => (
//     <View style={localStyles.trackSection}>
//       <Text style={localStyles.sectionTitle}>TRACK OVERVIEW - {currentRace.distance}</Text>
//       <View style={localStyles.trackContainer}>
//         {/* Straight track visualization */}
//         <View style={localStyles.straightTrack}>
          
//           {/* Starting Gate */}
//           <View style={[localStyles.trackDevice, { left: 20 }]}>
//             <View style={[localStyles.deviceDot, { backgroundColor: COLORS.successGreen }]} />
//             <Text style={localStyles.deviceLabel}>START</Text>
//           </View>

//           {/* LORA Devices along the track */}
//           {trackDevices.map((device) => (
//             <View 
//               key={device.id}
//               style={[
//                 localStyles.trackDevice,
//                 { 
//                   left: 20 + (device.position / currentRace.trackLength) * (width - 80)
//                 }
//               ]}
//             >
//               <View style={[
//                 localStyles.deviceDot, 
//                 { backgroundColor: getStatusColor(device.status) }
//               ]} />
//               <Text style={localStyles.deviceLabel}>
//                 {device.name.split(' ')[0]}
//               </Text>
//               <Text style={localStyles.deviceDistance}>{device.distanceFromStart}</Text>
//             </View>
//           ))}

//           {/* falcon position indicator */}
//           {selectedFalcon && (
//             <View 
//               style={[
//                 localStyles.falconMarker,
//                 { 
//                   left: 20 + (currentPosition / currentRace.trackLength) * (width - 80),
//                   backgroundColor: getStatusColor(selectedFalcon.status)
//                 }
//               ]}
//             >
//               <Text style={localStyles.falconMarkerText}>
//                 {selectedFalcon.falconName.split(' ')[0]}
//               </Text>
//             </View>
//           )}

//           {/* Track line */}
//           <View style={localStyles.trackLine} />
//         </View>

//         {/* Position indicator */}
//         <View style={localStyles.positionInfo}>
//           <Text style={localStyles.positionText}>
//             Current Position: {currentPosition.toFixed(1)}m / {currentRace.trackLength}m
//           </Text>
//           <Text style={localStyles.speedText}>
//             Speed: {(currentPosition / Math.max(raceTime, 0.1)).toFixed(1)} m/s
//           </Text>
//         </View>
//       </View>
//     </View>
//   );

//   const falconSelection = () => (
//     <View style={localStyles.falconSelectionSection}>
//       <Text style={localStyles.sectionTitle}>SELECT falcon FOR RACE</Text>
//       <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//         <View style={localStyles.falconSelectionList}>
//           {falcons.map((falcon) => (
//             <TouchableOpacity
//               key={falcon.id}
//               style={[
//                 localStyles.falconSelectionCard,
//                 selectedFalcon?.id === falcon.id && localStyles.selectedFalconCard,
//                 isRaceActive && localStyles.disabledCard
//               ]}
//               onPress={() => selectfalconForRace(falcon)}
//               disabled={isRaceActive}
//             >
//               {/* <Image 
//                 source={{ uri: falcon.imagePath }} 
//                 style={localStyles.selectionfalconImage}
//                 defaultSource={require('./assets/falconplaceholder.png')}
//               /> */}
//               <View style={localStyles.selectionfalconInfo}>
//                 <Text style={localStyles.selectionfalconName}>{falcon.falconName}</Text>
//                 <Text style={localStyles.selectionfalconBreed}>{falcon.breed}</Text>
//                 <Text style={localStyles.selectionfalconWeight}>{falcon.weight}</Text>
//                 <View style={[
//                   localStyles.statusBadge,
//                   { backgroundColor: getStatusColor(falcon.status) }
//                 ]}>
//                   <Text style={localStyles.statusBadgeText}>
//                     {falcon.status.toUpperCase()}
//                   </Text>
//                 </View>
//               </View>
//             </TouchableOpacity>
//           ))}
//         </View>
//       </ScrollView>
//     </View>
//   );

//   const RaceResults = () => (
//     <View style={localStyles.resultsSection}>
//       <Text style={localStyles.sectionTitle}>RACE RESULTS</Text>
//       {raceResults.length === 0 ? (
//         <Text style={localStyles.noResults}>No races completed yet</Text>
//       ) : (
//         <View style={localStyles.resultsList}>
//           {raceResults
//             .sort((a, b) => a.time - b.time)
//             .map((result, index) => (
//               <View key={index} style={localStyles.resultItem}>
//                 <View style={localStyles.resultPosition}>
//                   <Text style={localStyles.positionRank}>#{index + 1}</Text>
//                 </View>
//                 <View style={localStyles.resultInfo}>
//                   <Text style={localStyles.resultfalconName}>{result.falconName}</Text>
//                   <Text style={localStyles.resultDetails}>
//                     {result.distance} • {new Date(result.timestamp).toLocaleTimeString()}
//                   </Text>
//                 </View>
//                 <View style={localStyles.resultTime}>
//                   <Text style={localStyles.timeText}>{result.time}s</Text>
//                   <Text style={localStyles.timeLabel}>Time</Text>
//                 </View>
//               </View>
//             ))
//           }
//         </View>
//       )}
//     </View>
//   );

//   const DeviceStatus = () => (
//     <View style={localStyles.deviceStatusSection}>
//       <Text style={localStyles.sectionTitle}>LORA DEVICE NETWORK</Text>
//       <Text style={localStyles.deviceSubtitle}>Mesh Network - Real-time Tracking</Text>
//       <View style={localStyles.deviceGrid}>
//         {trackDevices.map(device => (
//           <View key={device.id} style={localStyles.deviceStatusItem}>
//             <View style={localStyles.deviceHeader}>
//               <Text style={localStyles.deviceName}>{device.name}</Text>
//               <View style={[
//                 localStyles.statusDot, 
//                 { backgroundColor: getStatusColor(device.status) }
//               ]} />
//             </View>
//             <Text style={localStyles.deviceType}>{device.type.toUpperCase()}</Text>
//             <Text style={localStyles.deviceDistance}>{device.distanceFromStart}</Text>
//             <Text style={localStyles.deviceStatus}>{device.status}</Text>
//           </View>
//         ))}
//       </View>
//     </View>
//   );

//   return (
//     <View style={styles.screen}>
//       <StatusBar backgroundColor={COLORS.desertSand} barStyle="dark-content" />
      
//       <ScrollView showsVerticalScrollIndicator={false}>
//         {/* Race Overview */}
//         <RaceOverview />

//         {/* falcon Selection */}
//         <falconSelection />

//         {/* Track Map */}
//         <TrackMap />

//         {/* Race Results */}
//         <RaceResults />

//         {/* Device Status */}
//         <DeviceStatus />

//         {/* Quick Actions */}
//         <View style={localStyles.quickActions}>
//           <TouchableOpacity 
//             style={localStyles.quickButton}
//             onPress={stopRace}
//             disabled={!isRaceActive}
//           >
//             <Text style={localStyles.quickButtonText}>EMERGENCY STOP</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={localStyles.quickButton}>
//             <Text style={localStyles.quickButtonText}>SAVE DATA</Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={localStyles.quickButton}>
//             <Text style={localStyles.quickButtonText}>EXPORT REPORT</Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
//     </View>
//   );
// };

// const localStyles = StyleSheet.create({
//   raceOverview: {
//     backgroundColor: COLORS.warmStone,
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 16,
//   },
//   sectionTitle: {
//     fontFamily: FONTS.montserratBold,
//     fontSize: 18,
//     color: COLORS.charcoal,
//     marginBottom: 12,
//   },
//   selectedFalconInfo: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: COLORS.desertSand,
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 16,
//   },
//   falconImage: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     marginRight: 12,
//   },
//   selectedFalconDetails: {
//     flex: 1,
//   },
//   selectedFalconName: {
//     fontFamily: FONTS.montserratBold,
//     fontSize: 18,
//     color: COLORS.charcoal,
//     marginBottom: 4,
//   },
//   selectedFalconBreed: {
//     fontFamily: FONTS.montserratRegular,
//     fontSize: 14,
//     color: COLORS.charcoal + '80',
//     marginBottom: 2,
//   },
//   deviceId: {
//     fontFamily: FONTS.montserratRegular,
//     fontSize: 12,
//     color: COLORS.cobaltBlue,
//   },
//   nofalconSelected: {
//     fontFamily: FONTS.montserratItalic,
//     fontSize: 14,
//     color: COLORS.charcoal + '60',
//     textAlign: 'center',
//     padding: 20,
//   },
//   raceInfo: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 16,
//   },
//   raceMainInfo: {
//     flex: 1,
//   },
//   raceName: {
//     fontFamily: FONTS.montserratBold,
//     fontSize: 20,
//     color: COLORS.charcoal,
//     marginBottom: 4,
//   },
//   raceDetails: {
//     fontFamily: FONTS.montserratRegular,
//     fontSize: 14,
//     color: COLORS.charcoal + '80',
//   },
//   raceTimer: {
//     alignItems: 'center',
//   },
//   timerText: {
//     fontFamily: FONTS.orbitronBold,
//     fontSize: 24,
//     color: COLORS.cobaltBlue,
//   },
//   timerLabel: {
//     fontFamily: FONTS.montserratRegular,
//     fontSize: 12,
//     color: COLORS.charcoal + '80',
//   },
//   raceControls: {
//     flexDirection: 'row',
//     gap: 12,
//   },
//   controlButton: {
//     flex: 1,
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   startButton: {
//     backgroundColor: COLORS.oasisGreen,
//   },
//   stopButton: {
//     backgroundColor: COLORS.terracotta,
//   },
//   disabledButton: {
//     backgroundColor: COLORS.offlineGray,
//     opacity: 0.6,
//   },
//   controlButtonText: {
//     fontFamily: FONTS.montserratBold,
//     fontSize: 14,
//     color: COLORS.desertSand,
//   },
//   falconSelectionSection: {
//     backgroundColor: COLORS.warmStone,
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 16,
//   },
//   falconSelectionList: {
//     flexDirection: 'row',
//     gap: 12,
//   },
//   falconSelectionCard: {
//     width: 140,
//     backgroundColor: COLORS.desertSand,
//     borderRadius: 8,
//     padding: 12,
//     borderWidth: 2,
//     borderColor: 'transparent',
//   },
//   selectedFalconCard: {
//     borderColor: COLORS.cobaltBlue,
//   },
//   disabledCard: {
//     opacity: 0.6,
//   },
//   selectionfalconImage: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     alignSelf: 'center',
//     marginBottom: 8,
//   },
//   selectionfalconInfo: {
//     alignItems: 'center',
//   },
//   selectionfalconName: {
//     fontFamily: FONTS.montserratBold,
//     fontSize: 14,
//     color: COLORS.charcoal,
//     textAlign: 'center',
//     marginBottom: 2,
//   },
//   selectionfalconBreed: {
//     fontFamily: FONTS.montserratRegular,
//     fontSize: 12,
//     color: COLORS.charcoal + '80',
//     textAlign: 'center',
//     marginBottom: 2,
//   },
//   selectionfalconWeight: {
//     fontFamily: FONTS.montserratRegular,
//     fontSize: 11,
//     color: COLORS.charcoal + '60',
//     textAlign: 'center',
//     marginBottom: 6,
//   },
//   statusBadge: {
//     paddingHorizontal: 8,
//     paddingVertical: 2,
//     borderRadius: 10,
//   },
//   statusBadgeText: {
//     fontFamily: FONTS.montserratBold,
//     fontSize: 10,
//     color: COLORS.desertSand,
//   },
//   trackSection: {
//     backgroundColor: COLORS.warmStone,
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 16,
//   },
//   trackContainer: {
//     backgroundColor: COLORS.desertSand,
//     borderRadius: 8,
//     overflow: 'hidden',
//     padding: 16,
//   },
//   straightTrack: {
//     height: 120,
//     marginBottom: 16,
//   },
//   trackLine: {
//     position: 'absolute',
//     top: 30,
//     left: 20,
//     right: 20,
//     height: 4,
//     backgroundColor: COLORS.charcoal + '40',
//     borderRadius: 2,
//   },
//   trackDevice: {
//     position: 'absolute',
//     top: 20,
//     alignItems: 'center',
//   },
//   deviceDot: {
//     width: 16,
//     height: 16,
//     borderRadius: 8,
//     marginBottom: 4,
//     borderWidth: 2,
//     borderColor: COLORS.desertSand,
//   },
//   deviceLabel: {
//     fontFamily: FONTS.montserratBold,
//     fontSize: 10,
//     color: COLORS.charcoal,
//     textAlign: 'center',
//   },
//   deviceDistance: {
//     fontFamily: FONTS.montserratRegular,
//     fontSize: 8,
//     color: COLORS.charcoal + '60',
//     textAlign: 'center',
//   },
//   falconMarker: {
//     position: 'absolute',
//     top: 10,
//     width: 60,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 2,
//     borderColor: COLORS.desertSand,
//   },
//   falconMarkerText: {
//     fontFamily: FONTS.montserratBold,
//     fontSize: 10,
//     color: COLORS.desertSand,
//     textAlign: 'center',
//   },
//   positionInfo: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   positionText: {
//     fontFamily: FONTS.montserratBold,
//     fontSize: 14,
//     color: COLORS.charcoal,
//   },
//   speedText: {
//     fontFamily: FONTS.montserratRegular,
//     fontSize: 12,
//     color: COLORS.cobaltBlue,
//   },
//   resultsSection: {
//     backgroundColor: COLORS.warmStone,
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 16,
//   },
//   noResults: {
//     fontFamily: FONTS.montserratItalic,
//     fontSize: 14,
//     color: COLORS.charcoal + '60',
//     textAlign: 'center',
//     padding: 20,
//   },
//   resultsList: {
//     gap: 8,
//   },
//   resultItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: COLORS.desertSand,
//     padding: 12,
//     borderRadius: 8,
//   },
//   resultPosition: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: COLORS.cobaltBlue,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginRight: 12,
//   },
//   positionRank: {
//     fontFamily: FONTS.montserratBold,
//     fontSize: 16,
//     color: COLORS.desertSand,
//   },
//   resultInfo: {
//     flex: 1,
//   },
//   resultfalconName: {
//     fontFamily: FONTS.montserratBold,
//     fontSize: 16,
//     color: COLORS.charcoal,
//     marginBottom: 2,
//   },
//   resultDetails: {
//     fontFamily: FONTS.montserratRegular,
//     fontSize: 12,
//     color: COLORS.charcoal + '80',
//   },
//   resultTime: {
//     alignItems: 'flex-end',
//   },
//   timeText: {
//     fontFamily: FONTS.orbitronBold,
//     fontSize: 18,
//     color: COLORS.cobaltBlue,
//   },
//   timeLabel: {
//     fontFamily: FONTS.montserratRegular,
//     fontSize: 10,
//     color: COLORS.charcoal + '80',
//   },
//   deviceStatusSection: {
//     backgroundColor: COLORS.warmStone,
//     padding: 16,
//     borderRadius: 12,
//     marginBottom: 16,
//   },
//   deviceSubtitle: {
//     fontFamily: FONTS.montserratRegular,
//     fontSize: 12,
//     color: COLORS.charcoal + '80',
//     marginBottom: 12,
//   },
//   deviceGrid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//   },
//   deviceStatusItem: {
//     width: '48%',
//     backgroundColor: COLORS.desertSand,
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 8,
//   },
//   deviceHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   deviceName: {
//     fontFamily: FONTS.montserratBold,
//     fontSize: 14,
//     color: COLORS.charcoal,
//   },
//   statusDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//   },
//   deviceType: {
//     fontFamily: FONTS.montserratRegular,
//     fontSize: 10,
//     color: COLORS.charcoal + '60',
//     marginBottom: 4,
//   },
//   deviceStatus: {
//     fontFamily: FONTS.montserratBold,
//     fontSize: 12,
//     color: COLORS.charcoal,
//   },
//   quickActions: {
//     flexDirection: 'row',
//     gap: 8,
//     marginBottom: 24,
//   },
//   quickButton: {
//     flex: 1,
//     backgroundColor: COLORS.terracotta,
//     paddingVertical: 12,
//     borderRadius: 8,
//     alignItems: 'center',
//   },
//   quickButtonText: {
//     fontFamily: FONTS.montserratBold,
//     fontSize: 12,
//     color: COLORS.desertSand,
//     textAlign: 'center',
//   },
// });

// export default RaceControlScreen;
/////////////////////////////////

// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   Dimensions,
//   StatusBar,
//   Alert,
//   StyleSheet,
//   Image
// } from 'react-native';
// import { COLORS, FONTS, styles } from './theme';
// import realm from '../db/FalconRegistration'; // Import your Realm instance

// const { width } = Dimensions.get('window');

// const RaceControlScreen = () => {
//   const [selectedFalcon, setselectedFalcon] = useState(null);
//   const [raceTime, setRaceTime] = useState(0);
//   const [isRaceActive, setIsRaceActive] = useState(false);
//   const [raceResults, setRaceResults] = useState([]);
//   const [currentPosition, setCurrentPosition] = useState(0);
//   const [falcons, setFalcons] = useState([]);

//   // Load falcons from Realm database
//   useEffect(() => {
//     const loadfalconsFromRealm = () => {
//       try {
//         const falconsFromRealm = realm.objects('FalconRegistration');
//         const falconsWithStatus = falconsFromRealm.map(falcon => ({
//           id: falcon.id,
//           animalId: falcon.animalId,
//           falconName: falcon.falconName,
//           breed: falcon.breed,
//           weight: falcon.weight,
//           dateOfBirth: falcon.dateOfBirth,
//           sex: falcon.sex,
//           spayedNeutered: falcon.spayedNeutered,
//           distinguishingMarks: falcon.distinguishingMarks,
//           medicalNotes: falcon.medicalNotes,
//           imagePath: falcon.imagePath,
//           status: 'ready', // Add default status for racing
//           createdAt: falcon.createdAt
//         }));
//         setFalcons(falconsWithStatus);
//       } catch (error) {
//         console.error('Error loading falcons from Realm:', error);
//         Alert.alert('Error', 'Could not load registered falcons');
//       }
//     };

//     loadfalconsFromRealm();

//     // Optional: Add Realm listener for real-time updates
//     const falconsCollection = realm.objects('FalconRegistration');
//     falconsCollection.addListener(() => {
//       loadfalconsFromRealm();
//     });

//     return () => {
//       falconsCollection.removeAllListeners();
//     };
//   }, []);
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Alert,
  StyleSheet,
  Image,
} from 'react-native';
import { COLORS, FONTS, styles } from './theme';
import realm from '../db/database';
import ExportService from '../services/ExportService';
import RNFS from 'react-native-fs';
import Share from 'react-native-share';
import uuid from 'react-native-uuid';

const { width } = Dimensions.get('window');

const RaceControlScreen = () => {
  const [selectedFalcon, setselectedFalcon] = useState(null);
  const [raceTime, setRaceTime] = useState(0);
  const [isRaceActive, setIsRaceActive] = useState(false);
  const [raceResults, setRaceResults] = useState([]);
  const [currentPosition, setCurrentPosition] = useState(0);
  const [falcons, setFalcons] = useState([]);
  const [checkpoints, setCheckpoints] = useState([]);

  // Load falcons and race results from Realm
  useEffect(() => {
    const loadDataFromRealm = () => {
      try {
        // Load falcons
        const falconsFromRealm = realm.objects('FalconRegistration');
        const falconsWithStatus = falconsFromRealm.map(falcon => ({
          ...falcon,
          status: 'ready'
        }));
        setFalcons(Array.from(falconsWithStatus));

        // Load race results
        const results = realm.objects('RaceResults').sorted('raceDate', true);
        setRaceResults(Array.from(results));
      } catch (error) {
        console.error('Error loading data from Realm:', error);
      }
    };

    loadDataFromRealm();

    // Add listeners for real-time updates
    const falconsCollection = realm.objects('FalconRegistration');
    const resultsCollection = realm.objects('RaceResults');
    
    falconsCollection.addListener(loadDataFromRealm);
    resultsCollection.addListener(loadDataFromRealm);

    return () => {
      falconsCollection.removeAllListeners();
      resultsCollection.removeAllListeners();
    };
  }, []);


  const recordCheckpoint = (device, time) => {
    const checkpoint = {
      id: uuid.v4(),
      name: device.name,
      distance: device.position,
      splitTime: time,
      speed: currentPosition / Math.max(time, 0.1),
      timestamp: new Date()
    };
    
    setCheckpoints(prev => [...prev, checkpoint]);
  };

  // LORA device network configuration
  const [trackDevices, setTrackDevices] = useState([
    { 
      id: 'gate-1', 
      name: 'Starting Gate', 
      type: 'gate', 
      status: 'ready', 
      position: 0,
      distanceFromStart: '0m'
    },
    { 
      id: 'sensor-1', 
      name: 'Checkpoint 1', 
      type: 'sensor', 
      status: 'active', 
      position: 100,
      distanceFromStart: '100m'
    },
    { 
      id: 'sensor-2', 
      name: 'Checkpoint 2', 
      type: 'sensor', 
      status: 'active', 
      position: 200,
      distanceFromStart: '200m'
    },
    { 
      id: 'sensor-3', 
      name: 'Checkpoint 3', 
      type: 'sensor', 
      status: 'active', 
      position: 300,
      distanceFromStart: '300m'
    },
    { 
      id: 'sensor-finish', 
      name: 'Finish Line', 
      type: 'sensor', 
      status: 'active', 
      position: 400,
      distanceFromStart: '400m'
    },
  ]);

  // Race configuration
  const [currentRace, setCurrentRace] = useState({
    distance: '400m',
    trackLength: 400,
    status: 'waiting'
  });

  useEffect(() => {
    let interval;
    if (isRaceActive && selectedFalcon) {
      interval = setInterval(() => {
        setRaceTime(prev => prev + 0.1);
        
        // Simulate falcon movement based on time
        const speed = 8; // meters per second
        const newPosition = Math.min(
          currentRace.trackLength, 
          speed * raceTime
        );
        setCurrentPosition(newPosition);

        // Check if falcon reached finish line
        if (newPosition >= currentRace.trackLength) {
          finishRace();
        }
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isRaceActive, raceTime, selectedFalcon]);

  const startRace = () => {
    if (!selectedFalcon) {
      Alert.alert('No falcon Selected', 'Please select a falcon to start the race');
      return;
    }

    setIsRaceActive(true);
    setRaceTime(0);
    setCurrentPosition(0);
    
    // Update falcon status
    setFalcons(prev => prev.map(falcon => 
      falcon.id === selectedFalcon.id 
        ? { ...falcon, status: 'racing' }
        : falcon
    ));

    Alert.alert('Race Started', `Tracking initiated for ${selectedFalcon.falconName}`);
  };

  // const finishRace = () => {
  //   setIsRaceActive(false);
    
  //   const result = {
  //     falconId: selectedFalcon.id,
  //     animalId: selectedFalcon.animalId,
  //     falconName: selectedFalcon.falconName,
  //     time: raceTime,
  //     distance: currentRace.distance,
  //     timestamp: new Date().toISOString()
  //   };

  //   setRaceResults(prev => [...prev, result]);
    
  //   // Update falcon status
  //   setFalcons(prev => prev.map(falcon => 
  //     falcon.id === selectedFalcon.id 
  //       ? { ...falcon, status: 'finished' }
  //       : falcon
  //   ));

  //   Alert.alert(
  //     'Race Completed', 
  //     `${selectedFalcon.falconName} finished in ${raceTime} seconds!`
  //   );
  // };
  const finishRace = () => {
    setIsRaceActive(false);
    
    const result = {
      id: uuid.v4(),
      animalId: selectedFalcon.animalId,
      falconName: selectedFalcon.falconName,
      breed: selectedFalcon.breed,
      weight: selectedFalcon.weight,
      raceDistance: currentRace.distance,
      trackLength: currentRace.trackLength,
      completionTime: raceTime,
      averageSpeed: currentRace.trackLength / raceTime,
      maxSpeed: checkpoints.length > 0 ? Math.max(...checkpoints.map(cp => cp.speed)) : 0,
      raceDate: new Date(),
      checkpoints: checkpoints,
      weatherConditions: 'Normal',
      trackConditions: 'Good',
      notes: '',
      exported: false,
      createdAt: new Date(),
    };

    // Save to Realm
    saveRaceResult(result);
    
    setFalcons(prev => prev.map(falcon => 
      falcon.id === selectedFalcon.id 
        ? { ...falcon, status: 'finished' }
        : falcon
    ));

    Alert.alert(
      'Race Completed', 
      `${selectedFalcon.falconName} finished in ${raceTime} seconds!\nData saved locally.`
    );
  };
  const saveRaceResult = (result) => {
    try {
      realm.write(() => {
        // Save main race result
        const savedRace = realm.create('RaceResults', result);
        
        // Save checkpoints with race reference
        result.checkpoints.forEach(checkpoint => {
          realm.create('Checkpoint', {
            ...checkpoint,
            raceId: savedRace.id
          });
        });
      });
      
      console.log('Race result saved successfully');
    } catch (error) {
      console.error('Error saving race result:', error);
      Alert.alert('Error', 'Could not save race result locally');
    }
  };


  const stopRace = () => {
    setIsRaceActive(false);
    Alert.alert('Race Stopped', 'Race has been stopped manually');
  };

  const selectfalconForRace = (falcon) => {
    if (isRaceActive) {
      Alert.alert('Race in Progress', 'Cannot change falcon during active race');
      return;
    }
    setselectedFalcon(falcon);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'ready': return COLORS.successGreen;
      case 'racing': return COLORS.cobaltBlue;
      case 'finished': return COLORS.oasisGreen;
      case 'inactive': return COLORS.offlineGray;
      default: return COLORS.warningYellow;
    }
  };

   const handleSaveData = () => {
    const totalRaces = realm.objects('RaceResults').length;
    Alert.alert(
      'Data Saved', 
      `All race data is stored locally.\n\nTotal races recorded: ${totalRaces}\n\nUse "EXPORT REPORT" to generate detailed reports.`
    );
  };

  const handleExportReport = async () => {
    try {
      if (raceResults.length === 0) {
        Alert.alert('No Data', 'No race results to export');
        return;
      }

      Alert.alert(
        'Export Report',
        'Choose export format:',
        [
          { text: 'Cancel', style: 'cancel' },
          { 
            text: 'JSON', 
            onPress: () => exportReport('json')
          },
          { 
            text: 'CSV', 
            onPress: () => exportReport('csv')
          },
          { 
            text: 'TXT', 
            onPress: () => exportReport('txt')
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to export report');
    }
  };

  const exportReport = async (format) => {
    try {
      const result = await ExportService.exportRaceData(raceResults, format);
      
      if (result.success) {
        // Share the file
        await Share.open({
          url: `file://${result.filePath}`,
          type: format === 'csv' ? 'text/csv' : format === 'txt' ? 'text/plain' : 'application/json',
          filename: result.fileName,
          subject: `Race Results Report - ${new Date().toLocaleDateString()}`,
          message: `Canine Racing Performance Report - ${raceResults.length} races`
        });

        Alert.alert('Success', 'Report exported successfully!');
      } else {
        Alert.alert('Export Error', result.error);
      }
    } catch (error) {
      if (error.message !== 'User did not share') {
        Alert.alert('Export Error', 'Failed to export report');
      }
    }
  };

  const RaceOverview = () => (
    <View style={localStyles.raceOverview}>
      <Text style={localStyles.sectionTitle}>SINGLE falcon RACE CONTROL</Text>
      
      {/* Selected falcon Info */}
      {selectedFalcon ? (
        <View style={localStyles.selectedFalconInfo}>
          {selectedFalcon.imagePath ? (
            <Image 
              source={{ uri: selectedFalcon.imagePath }} 
              style={localStyles.falconImage}
              defaultSource={require('../assets/falconplaceholder.png')}
            />
          ) : (
            <View style={localStyles.falconImagePlaceholder}>
              <Text style={localStyles.placeholderText}>No Image</Text>
            </View>
          )}
          <View style={localStyles.selectedFalconDetails}>
            <Text style={localStyles.selectedFalconName}>{selectedFalcon.falconName}</Text>
            <Text style={localStyles.selectedFalconBreed}>{selectedFalcon.breed} • {selectedFalcon.weight}</Text>
            <Text style={localStyles.animalId}>Animal ID: {selectedFalcon.animalId}</Text>
          </View>
        </View>
      ) : (
        <Text style={localStyles.nofalconSelected}>No falcon selected for race</Text>
      )}

      <View style={localStyles.raceInfo}>
        <View style={localStyles.raceMainInfo}>
          <Text style={localStyles.raceName}>Single falcon Time Trial</Text>
          <Text style={localStyles.raceDetails}>{currentRace.distance} • Straight Track</Text>
        </View>
        <View style={localStyles.raceTimer}>
          <Text style={localStyles.timerText}>
            {raceTime}s
          </Text>
          <Text style={localStyles.timerLabel}>Race Time</Text>
        </View>
      </View>

      <View style={localStyles.raceControls}>
        <TouchableOpacity 
          style={[
            localStyles.controlButton, 
            localStyles.startButton,
            !selectedFalcon && localStyles.disabledButton
          ]}
          onPress={startRace}
          disabled={isRaceActive || !selectedFalcon}
        >
          <Text style={localStyles.controlButtonText}>
            {isRaceActive ? 'RACE IN PROGRESS' : 'START RACE'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[
            localStyles.controlButton, 
            localStyles.stopButton,
            !isRaceActive && localStyles.disabledButton
          ]}
          onPress={stopRace}
          disabled={!isRaceActive}
        >
          <Text style={localStyles.controlButtonText}>STOP RACE</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const TrackMap = () => (
    <View style={localStyles.trackSection}>
      <Text style={localStyles.sectionTitle}>TRACK OVERVIEW - {currentRace.distance}</Text>
      <View style={localStyles.trackContainer}>
        {/* Straight track visualization */}
        <View style={localStyles.straightTrack}>
          
          {/* Starting Gate */}
          <View style={[localStyles.trackDevice, { left: 20 }]}>
            <View style={[localStyles.deviceDot, { backgroundColor: COLORS.successGreen }]} />
            <Text style={localStyles.deviceLabel}>START</Text>
          </View>

          {/* LORA Devices along the track */}
          {trackDevices.map((device) => (
            <View 
              key={device.id}
              style={[
                localStyles.trackDevice,
                { 
                  left: 20 + (device.position / currentRace.trackLength) * (width - 80)
                }
              ]}
            >
              <View style={[
                localStyles.deviceDot, 
                { backgroundColor: getStatusColor(device.status) }
              ]} />
              <Text style={localStyles.deviceLabel}>
                {device.name.split(' ')[0]}
              </Text>
              <Text style={localStyles.deviceDistance}>{device.distanceFromStart}</Text>
            </View>
          ))}

          {/* falcon position indicator */}
          {selectedFalcon && (
            <View 
              style={[
                localStyles.falconMarker,
                { 
                  left: 20 + (currentPosition / currentRace.trackLength) * (width - 80),
                  backgroundColor: getStatusColor(selectedFalcon.status)
                }
              ]}
            >
              <Text style={localStyles.falconMarkerText}>
                {selectedFalcon.falconName.split(' ')[0]}
              </Text>
            </View>
          )}

          {/* Track line */}
          <View style={localStyles.trackLine} />
        </View>

        {/* Position indicator */}
        <View style={localStyles.positionInfo}>
          <Text style={localStyles.positionText}>
            Current Position: {currentPosition}m / {currentRace.trackLength}m
          </Text>
          <Text style={localStyles.speedText}>
            Speed: {(currentPosition / Math.max(raceTime, 0.1))} m/s
          </Text>
        </View>
      </View>
    </View>
  );

  const falconSelection = () => (
    <View style={localStyles.falconSelectionSection}>
      <Text style={localStyles.sectionTitle}>SELECT falcon FOR RACE</Text>
      {falcons.length === 0 ? (
        <Text style={localStyles.nofalconsAvailable}>No falcons registered yet</Text>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={localStyles.falconSelectionList}>
            {falcons.map((falcon) => (
              <TouchableOpacity
                key={falcon.id}
                style={[
                  localStyles.falconSelectionCard,
                  selectedFalcon?.id === falcon.id && localStyles.selectedFalconCard,
                  isRaceActive && localStyles.disabledCard
                ]}
                onPress={() => selectfalconForRace(falcon)}
                disabled={isRaceActive}
              >
                {falcon.imagePath ? (
                  <Image 
                    source={{ uri: falcon.imagePath }} 
                    style={localStyles.selectionfalconImage}
                    defaultSource={require('../assets/falconplaceholder.png')}
                  />
                ) : (
                  <View style={localStyles.selectionImagePlaceholder}>
                    <Text style={localStyles.placeholderTextSmall}>No Image</Text>
                  </View>
                )}
                <View style={localStyles.selectionfalconInfo}>
                  <Text style={localStyles.selectionfalconName}>{falcon.falconName}</Text>
                  <Text style={localStyles.selectionAnimalId}>{falcon.animalId}</Text>
                  <Text style={localStyles.selectionfalconBreed}>{falcon.breed}</Text>
                  <Text style={localStyles.selectionfalconWeight}>{falcon.weight}</Text>
                  <View style={[
                    localStyles.statusBadge,
                    { backgroundColor: getStatusColor(falcon.status) }
                  ]}>
                    <Text style={localStyles.statusBadgeText}>
                      {falcon.status.toUpperCase()}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );

  const RaceResults = () => (
    <View style={localStyles.resultsSection}>
      <Text style={localStyles.sectionTitle}>RACE RESULTS</Text>
      {raceResults.length === 0 ? (
        <Text style={localStyles.noResults}>No races completed yet</Text>
      ) : (
        <View style={localStyles.resultsList}>
          {raceResults
            .sort((a, b) => a.time - b.time)
            .map((result, index) => (
              <View key={index} style={localStyles.resultItem}>
                <View style={localStyles.resultPosition}>
                  <Text style={localStyles.positionRank}>#{index + 1}</Text>
                </View>
                <View style={localStyles.resultInfo}>
                  <Text style={localStyles.resultfalconName}>{result.falconName}</Text>
                  <Text style={localStyles.resultAnimalId}>ID: {result.animalId}</Text>
                  <Text style={localStyles.resultDetails}>
                    {result.distance} • {new Date(result.timestamp).toLocaleTimeString()}
                  </Text>
                </View>
                <View style={localStyles.resultTime}>
                  <Text style={localStyles.timeText}>{result.time}s</Text>
                  <Text style={localStyles.timeLabel}>Time</Text>
                </View>
              </View>
            ))
          }
        </View>
      )}
    </View>
  );

  const DeviceStatus = () => (
    <View style={localStyles.deviceStatusSection}>
      <Text style={localStyles.sectionTitle}>LORA DEVICE NETWORK</Text>
      <Text style={localStyles.deviceSubtitle}>Mesh Network - Real-time Tracking</Text>
      <View style={localStyles.deviceGrid}>
        {trackDevices.map(device => (
          <View key={device.id} style={localStyles.deviceStatusItem}>
            <View style={localStyles.deviceHeader}>
              <Text style={localStyles.deviceName}>{device.name}</Text>
              <View style={[
                localStyles.statusDot, 
                { backgroundColor: getStatusColor(device.status) }
              ]} />
            </View>
            <Text style={localStyles.deviceType}>{device.type.toUpperCase()}</Text>
            <Text style={localStyles.deviceDistance}>{device.distanceFromStart}</Text>
            <Text style={localStyles.deviceStatus}>{device.status}</Text>
          </View>
        ))}
      </View>
    </View>
  );

    const QuickActions = () => (
    <View style={localStyles.quickActions}>
      <TouchableOpacity 
        style={[
          localStyles.quickButton,
          !isRaceActive && localStyles.disabledButton
        ]}
        onPress={stopRace}
        disabled={!isRaceActive}
      >
        <Text style={localStyles.quickButtonText}>EMERGENCY STOP</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={localStyles.quickButton}
        onPress={handleSaveData}
      >
        <Text style={localStyles.quickButtonText}>SAVE DATA</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={[
          localStyles.quickButton,
          raceResults.length === 0 && localStyles.disabledButton
        ]}
        onPress={handleExportReport}
        disabled={raceResults.length === 0}
      >
        <Text style={localStyles.quickButtonText}>EXPORT REPORT</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.screen}>
      <StatusBar backgroundColor={COLORS.desertSand} barStyle="dark-content" />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Race Overview */}
        <RaceOverview />

        {/* falcon Selection */}
        <falconSelection />

        {/* Track Map */}
        <TrackMap />

        {/* Race Results */}
        <RaceResults />

        {/* Device Status */}
        <DeviceStatus />

        {/* Quick Actions */}
             <QuickActions />

      </ScrollView>
    </View>
  );
};

const localStyles = StyleSheet.create({
  raceOverview: {
    backgroundColor: COLORS.warmStone,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: FONTS.montserratBold,
    fontSize: 18,
    color: COLORS.charcoal,
    marginBottom: 12,
  },
  selectedFalconInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.desertSand,
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  falconImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 12,
  },
  falconImagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.offlineGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  placeholderText: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 12,
    color: COLORS.desertSand,
  },
  selectedFalconDetails: {
    flex: 1,
  },
  selectedFalconName: {
    fontFamily: FONTS.montserratBold,
    fontSize: 18,
    color: COLORS.charcoal,
    marginBottom: 4,
  },
  selectedFalconBreed: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 14,
    color: COLORS.charcoal + '80',
    marginBottom: 2,
  },
  animalId: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 12,
    color: COLORS.cobaltBlue,
  },
  nofalconSelected: {
    fontFamily: FONTS.montserratItalic,
    fontSize: 14,
    color: COLORS.charcoal + '60',
    textAlign: 'center',
    padding: 20,
  },
  nofalconsAvailable: {
    fontFamily: FONTS.montserratItalic,
    fontSize: 14,
    color: COLORS.charcoal + '60',
    textAlign: 'center',
    padding: 20,
  },
  raceInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  raceMainInfo: {
    flex: 1,
  },
  raceName: {
    fontFamily: FONTS.montserratBold,
    fontSize: 20,
    color: COLORS.charcoal,
    marginBottom: 4,
  },
  raceDetails: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 14,
    color: COLORS.charcoal + '80',
  },
  raceTimer: {
    alignItems: 'center',
  },
  timerText: {
    fontFamily: FONTS.orbitronBold,
    fontSize: 24,
    color: COLORS.cobaltBlue,
  },
  timerLabel: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 12,
    color: COLORS.charcoal + '80',
  },
  raceControls: {
    flexDirection: 'row',
    gap: 12,
  },
  controlButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  startButton: {
    backgroundColor: COLORS.oasisGreen,
  },
  stopButton: {
    backgroundColor: COLORS.terracotta,
  },
  disabledButton: {
    backgroundColor: COLORS.offlineGray,
    opacity: 0.6,
  },
  controlButtonText: {
    fontFamily: FONTS.montserratBold,
    fontSize: 14,
    color: COLORS.desertSand,
  },
  falconSelectionSection: {
    backgroundColor: COLORS.warmStone,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  falconSelectionList: {
    flexDirection: 'row',
    gap: 12,
  },
  falconSelectionCard: {
    width: 140,
    backgroundColor: COLORS.desertSand,
    borderRadius: 8,
    padding: 12,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedFalconCard: {
    borderColor: COLORS.cobaltBlue,
  },
  disabledCard: {
    opacity: 0.6,
  },
  selectionfalconImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignSelf: 'center',
    marginBottom: 8,
  },
  selectionImagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.offlineGray,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 8,
  },
  placeholderTextSmall: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 10,
    color: COLORS.desertSand,
  },
  selectionfalconInfo: {
    alignItems: 'center',
  },
  selectionfalconName: {
    fontFamily: FONTS.montserratBold,
    fontSize: 14,
    color: COLORS.charcoal,
    textAlign: 'center',
    marginBottom: 2,
  },
  selectionAnimalId: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 10,
    color: COLORS.cobaltBlue,
    textAlign: 'center',
    marginBottom: 2,
  },
  selectionfalconBreed: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 12,
    color: COLORS.charcoal + '80',
    textAlign: 'center',
    marginBottom: 2,
  },
  selectionfalconWeight: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 11,
    color: COLORS.charcoal + '60',
    textAlign: 'center',
    marginBottom: 6,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  statusBadgeText: {
    fontFamily: FONTS.montserratBold,
    fontSize: 10,
    color: COLORS.desertSand,
  },
  trackSection: {
    backgroundColor: COLORS.warmStone,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  trackContainer: {
    backgroundColor: COLORS.desertSand,
    borderRadius: 8,
    overflow: 'hidden',
    padding: 16,
  },
  straightTrack: {
    height: 120,
    marginBottom: 16,
  },
  trackLine: {
    position: 'absolute',
    top: 30,
    left: 20,
    right: 20,
    height: 4,
    backgroundColor: COLORS.charcoal + '40',
    borderRadius: 2,
  },
  trackDevice: {
    position: 'absolute',
    top: 20,
    alignItems: 'center',
  },
  deviceDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    marginBottom: 4,
    borderWidth: 2,
    borderColor: COLORS.desertSand,
  },
  deviceLabel: {
    fontFamily: FONTS.montserratBold,
    fontSize: 10,
    color: COLORS.charcoal,
    textAlign: 'center',
  },
  deviceDistance: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 8,
    color: COLORS.charcoal + '60',
    textAlign: 'center',
  },
  falconMarker: {
    position: 'absolute',
    top: 10,
    width: 60,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.desertSand,
  },
  falconMarkerText: {
    fontFamily: FONTS.montserratBold,
    fontSize: 10,
    color: COLORS.desertSand,
    textAlign: 'center',
  },
  positionInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  positionText: {
    fontFamily: FONTS.montserratBold,
    fontSize: 14,
    color: COLORS.charcoal,
  },
  speedText: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 12,
    color: COLORS.cobaltBlue,
  },
  resultsSection: {
    backgroundColor: COLORS.warmStone,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  noResults: {
    fontFamily: FONTS.montserratItalic,
    fontSize: 14,
    color: COLORS.charcoal + '60',
    textAlign: 'center',
    padding: 20,
  },
  resultsList: {
    gap: 8,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.desertSand,
    padding: 12,
    borderRadius: 8,
  },
  resultPosition: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.cobaltBlue,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  positionRank: {
    fontFamily: FONTS.montserratBold,
    fontSize: 16,
    color: COLORS.desertSand,
  },
  resultInfo: {
    flex: 1,
  },
  resultfalconName: {
    fontFamily: FONTS.montserratBold,
    fontSize: 16,
    color: COLORS.charcoal,
    marginBottom: 2,
  },
  resultAnimalId: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 12,
    color: COLORS.cobaltBlue,
    marginBottom: 2,
  },
  resultDetails: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 12,
    color: COLORS.charcoal + '80',
  },
  resultTime: {
    alignItems: 'flex-end',
  },
  timeText: {
    fontFamily: FONTS.orbitronBold,
    fontSize: 18,
    color: COLORS.cobaltBlue,
  },
  timeLabel: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 10,
    color: COLORS.charcoal + '80',
  },
  deviceStatusSection: {
    backgroundColor: COLORS.warmStone,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  deviceSubtitle: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 12,
    color: COLORS.charcoal + '80',
    marginBottom: 12,
  },
  deviceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  deviceStatusItem: {
    width: '48%',
    backgroundColor: COLORS.desertSand,
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  deviceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  deviceName: {
    fontFamily: FONTS.montserratBold,
    fontSize: 14,
    color: COLORS.charcoal,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  deviceType: {
    fontFamily: FONTS.montserratRegular,
    fontSize: 10,
    color: COLORS.charcoal + '60',
    marginBottom: 4,
  },
  deviceStatus: {
    fontFamily: FONTS.montserratBold,
    fontSize: 12,
    color: COLORS.charcoal,
  },
  quickActions: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  quickButton: {
    flex: 1,
    backgroundColor: COLORS.terracotta,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  quickButtonText: {
    fontFamily: FONTS.montserratBold,
    fontSize: 12,
    color: COLORS.desertSand,
    textAlign: 'center',
  },
});

export default RaceControlScreen;