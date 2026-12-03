// Restrict the distortion to the viewport edges, so the centre stays readable.
const edgeMask = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100"><defs><linearGradient id="edge"><stop stop-color="white"/><stop offset=".025" stop-color="white"/><stop offset=".075" stop-color="white" stop-opacity="0"/><stop offset=".925" stop-color="white" stop-opacity="0"/><stop offset=".975" stop-color="white"/><stop offset="1" stop-color="white"/></linearGradient></defs><rect width="100" height="100" fill="url(#edge)"/></svg>'
)}`;

// A neutral red channel leaves horizontal positions unchanged. The green
// channel samples toward the middle vertically, stretching the top upward and
// the bottom downward. Its strength smoothly falls to zero away from the sides.
const stretchMap = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000"><defs><linearGradient id="sides"><stop stop-color="white"/><stop offset=".02" stop-color="white" stop-opacity=".64"/><stop offset=".04" stop-color="white" stop-opacity=".36"/><stop offset=".06" stop-color="white" stop-opacity=".16"/><stop offset=".08" stop-color="white" stop-opacity=".04"/><stop offset=".1" stop-color="white" stop-opacity="0"/><stop offset=".9" stop-color="white" stop-opacity="0"/><stop offset=".92" stop-color="white" stop-opacity=".04"/><stop offset=".94" stop-color="white" stop-opacity=".16"/><stop offset=".96" stop-color="white" stop-opacity=".36"/><stop offset=".98" stop-color="white" stop-opacity=".64"/><stop offset="1" stop-color="white"/></linearGradient><linearGradient id="vertical" x1="0" y1="0" x2="0" y2="1"><stop stop-color="rgb(128,255,128)"/><stop offset=".5" stop-color="rgb(128,128,128)"/><stop offset="1" stop-color="rgb(128,0,128)"/></linearGradient><mask id="mask"><rect width="1000" height="1000" fill="url(#sides)"/></mask></defs><rect width="1000" height="1000" fill="rgb(128,128,128)"/><rect width="1000" height="1000" fill="url(#vertical)" mask="url(#mask)"/></svg>'
)}`;

export default function CarouselEdgeEffect() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="pointer-events-none absolute">
      <defs>
        <filter id="crm-carousel-edges" x="0" y="-20%" width="100%" height="140%" colorInterpolationFilters="sRGB">
          <feImage href={edgeMask} x="0" y="-20%" width="100%" height="140%" preserveAspectRatio="none" result="edgeMask" />
          <feImage href={stretchMap} x="0" y="-20%" width="100%" height="140%" preserveAspectRatio="none" result="stretchImage" />
          <feColorMatrix in="stretchImage" type="matrix" values="0 0 0 0 .5  0 1 0 0 -.001960784  0 0 0 0 .5  0 0 0 1 0" result="stretchMap" />
          <feDisplacementMap in="SourceGraphic" in2="stretchMap" scale="96" xChannelSelector="R" yChannelSelector="G" result="warped" />
          <feDisplacementMap in="SourceGraphic" in2="stretchMap" scale="108" xChannelSelector="R" yChannelSelector="G" result="redWarp" />
          <feDisplacementMap in="SourceGraphic" in2="stretchMap" scale="84" xChannelSelector="R" yChannelSelector="G" result="blueWarp" />
          <feColorMatrix in="redWarp" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red" />
          <feColorMatrix in="warped" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="green" />
          <feColorMatrix in="blueWarp" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue" />
          <feBlend in="red" in2="green" mode="screen" result="redGreen" />
          <feBlend in="redGreen" in2="blue" mode="screen" result="fringed" />
          <feComposite in="fringed" in2="edgeMask" operator="in" result="edges" />
          <feComposite in="warped" in2="edgeMask" operator="out" result="centre" />
          <feComposite in="centre" in2="edges" operator="arithmetic" k2="1" k3="1" />
        </filter>
      </defs>
    </svg>
  );
}
