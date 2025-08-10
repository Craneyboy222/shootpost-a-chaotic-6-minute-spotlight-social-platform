import React from 'react';
import PropTypes from 'prop-types';

interface VideoProps {
  src: string;
  className?: string;
}

const Video: React.FC<VideoProps> = ({ src, className = '' }) => {
  return (
    <video className={`w-full h-auto ${className}`} controls aria-label="Video player">
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
};

Video.propTypes = {
  src: PropTypes.string.isRequired,
  className: PropTypes.string,
};

export default Video;