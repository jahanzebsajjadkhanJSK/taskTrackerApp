/**
 * Animation Utilities
 * Configures LayoutAnimation presets for smooth UI transitions
 */

import { LayoutAnimation, Platform, UIManager } from 'react-native';
import { ANIMATION } from './constants';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

/**
 * Animation configurations for different actions
 */
export const animations = {
  /**
   * Animation when adding a new task
   * Smooth fade-in and spring effect
   */
  addTask: () => {
    LayoutAnimation.configureNext(
      LayoutAnimation.create(
        ANIMATION.normal,
        LayoutAnimation.Types.easeInEaseOut,
        LayoutAnimation.Properties.opacity
      )
    );
  },

  /**
   * Animation when deleting a task
   * Smooth fade-out and collapse
   */
  deleteTask: () => {
    LayoutAnimation.configureNext(
      LayoutAnimation.create(
        ANIMATION.fast,
        LayoutAnimation.Types.easeInEaseOut,
        LayoutAnimation.Properties.opacity
      )
    );
  },

  /**
   * Animation when toggling task completion
   * Quick spring animation
   */
  toggleTask: () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  },

  /**
   * General spring animation
   * Used for general UI updates
   */
  spring: () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
  },

  /**
   * Linear animation
   * Simple fade
   */
  linear: () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.linear);
  },
};

/**
 * Custom animation helper
 * Allows creating custom animations with specific parameters
 */
export const createCustomAnimation = (
  duration: number,
  type: keyof typeof LayoutAnimation.Types,
  property: keyof typeof LayoutAnimation.Properties
) => {
  return () => {
    LayoutAnimation.configureNext(
      LayoutAnimation.create(duration, LayoutAnimation.Types[type], LayoutAnimation.Properties[property])
    );
  };
};
