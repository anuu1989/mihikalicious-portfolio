import { image } from '../data/derived'

const Photo = ({ photo, ...props }) => (
  <img
    src={image(photo.large)}
    srcSet={`${image(photo.small)} 800w, ${image(photo.large)} 1400w`}
    alt={photo.alt}
    style={{ objectPosition: photo.focus }}
    {...props}
  />
)

export default Photo
