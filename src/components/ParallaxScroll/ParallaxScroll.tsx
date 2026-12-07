import React from 'react';
import type { BaseAnimationProps } from '../../lib/types/common';

export interface ParallaxScrollProps extends BaseAnimationProps { }

export const ParallaxScroll = React.forwardRef<
  HTMLElement,
  ParallaxScrollProps
>(
  (
    {
      as: Component = 'div',
      duration = 500,
      delay = 0,
      timingFunction = 'ease-out',
      respectMotionPreference = true,
      children,
      className,
      style,
      ...props
    },
    ref
  ) => {
    return React.createElement(Component, { ref, ...props });
  }
);
