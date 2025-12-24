const ImageWithFallback = ({ src, alt = 'Image', ...props }) => {
    const handleError = (e) => {
      e.target.onerror = null;
      e.target.src = '/images/default.png';
    };
  
    return <img src={src} alt={alt} onError={handleError} {...props} />;
  };
  
  export default ImageWithFallback;
  