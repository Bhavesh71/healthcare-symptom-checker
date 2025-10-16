const LoadingSpinner = () => (
  <div className="flex justify-center items-center py-4">
    <div
      className="w-10 h-10 md:w-12 md:h-12 border-4 border-t-transparent rounded-full animate-spin"
      style={{
        borderColor: 'rgba(0,191,255,0.6)',
        borderTopColor: '#00BFFF',
        boxShadow: '0 0 12px rgba(0,191,255,0.6), 0 0 20px rgba(106,90,205,0.4)',
      }}
    ></div>
  </div>
);

export default LoadingSpinner;
