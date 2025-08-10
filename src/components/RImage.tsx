//@ts-nocheck
import React, { useState } from 'react';
import { Image, StyleSheet } from 'react-native';

const RemoteImage = ({ url, width = 100, height = 50, borderRadius=0 }) => {
  const [error, setError] = useState(false);

  return (
    <Image
      source={
        error
          ? require('../assets/placeholder.png') // Local fallback image
          : { uri: url }
      }
      onError={() => setError(true)}
      style={[styles.image, { width, height, borderRadius }]}
      resizeMode="contain"
    />
  );
};

const styles = StyleSheet.create({
  image: {
    backgroundColor: '#f0f0f0', // optional placeholder background
  },
});

export default RemoteImage;
