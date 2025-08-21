import { Carousel as BootstrapCarousel } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
export function Carousel() {
  return (
    <BootstrapCarousel interval={4000}>
      <BootstrapCarousel.Item>
        <img
          src="banner1.jpg"
          className="d-block w-100 slider"
          alt="Slide 1"
          style={{ height: "60vh", objectFit: "cover" }}
        />
      </BootstrapCarousel.Item>

      <BootstrapCarousel.Item>
      <img
          src="banner2.jpg"
          className="d-block w-100 slider"
          alt="Slide 1"
          style={{ height: "60vh", objectFit: "cover" }}
        />
      </BootstrapCarousel.Item>
      <BootstrapCarousel.Item>
      <img
          src="banner3.jpg"
          className="d-block w-100 slider"
          alt="Slide 1"
          style={{ height: "60vh", objectFit: "cover" }}
        />
      </BootstrapCarousel.Item>
    </BootstrapCarousel>
  );
}
