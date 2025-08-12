// components/DeferOnView.jsx
import { useEffect, useRef, useState } from "react";

export default function DeferOnView({ children, rootMargin = "200px" }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!ref.current || show) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setShow(true);
        io.disconnect();
      }
    }, { rootMargin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [show]);

  return <div ref={ref}>{show ? children : null}</div>;
}
