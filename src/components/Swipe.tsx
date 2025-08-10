//@ts-nocheck
import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { PanGestureHandler } from 'react-native-gesture-handler';
import Icon from 'react-native-vector-icons/Ionicons'; 
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  withSpring,
  runOnJS
} from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const SLIDE_LIMIT = width * 0.65;

export default function SwipeToPay() {
  const [paid, setPaid] = useState(false);
  const translateX = useSharedValue(0);

  const completePayment = () => setPaid(true);

  const gestureHandler = useAnimatedScrollHandler({
    onActive: (event) => {
      translateX.value = Math.max(0, Math.min(event.translationX, width - 80));
    },
    onEnd: () => {
      if (translateX.value > SLIDE_LIMIT) {
        runOnJS(completePayment)();
        translateX.value = withSpring(width - 80);
      } else {
        translateX.value = withSpring(0);
      }
    }
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View style={styles.container}>
      <View style={styles.slider}>
        <Text style={styles.sliderText}>
          {paid ? 'Payment Successful 🎉' : 'Proceed'}
        </Text>
        <PanGestureHandler onGestureEvent={gestureHandler}>
          <Animated.View style={[styles.swipeButton, animatedStyle]}>
            <Text style={styles.arrow}> <Icon name="chevron-forward" size={30} color="#4CAF50" /></Text>
          </Animated.View>
        </PanGestureHandler>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
    justifyContent: 'center',
    alignItems: 'center',
  },
  slider: {
    width: width - 40,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'white',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  sliderText: {
    position: 'absolute',
    alignSelf: 'center',
    color: '#999',
    fontSize: 18,
    fontWeight: '600',
  },
  swipeButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFEC89',
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrow: {
    fontSize: 24,
    color: 'white',
  },
});
