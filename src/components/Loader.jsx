import { Spin } from 'antd';

function Loader({ 
  size = 'large', 
  tip = 'Loading...', 
  style,
  spinning = true,
  children 
}) {
  if (children) {
    // Wrap children with spinner overlay
    return (
      <Spin spinning={spinning} tip={tip} size={size}>
        <div style={{ minHeight: '200px', ...style }}>
          {children}
        </div>
      </Spin>
    );
  }

  // Full page centered loader
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '50vh',
        width: '100%',
        ...style,
      }}
    >
      <Spin size={size} tip={tip} />
    </div>
  );
}

export default Loader;