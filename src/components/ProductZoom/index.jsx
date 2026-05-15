import InnerImageZoom from 'react-inner-image-zoom';
import 'react-inner-image-zoom/lib/styles.min.css';

function ProductZoom({ image }) {
  return (
    <div className="w-full h-full">
      <InnerImageZoom
        src={image}
        zoomSrc={image}
        zoomType="hover"
        zoomScale={1}
        imgAttributes={{
          className: "w-full h-full object-cover"
        }}
      />
    </div>
  );
}


export default ProductZoom;
