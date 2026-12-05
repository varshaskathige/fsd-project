import img1 from "../assets/hero3.jpg"; 
import img2 from "../assets/library1.jpg";
import img3 from "../assets/hostel1.jpg";
import img4 from "../assets/a2025_4.jpg"; 
import img5 from "../assets/hero4.jpg";
import img6 from "../assets/a2023_1.jpg";
import img7 from "../assets/gallery1.jpg"; 
import img8 from "../assets/gallery2.jpg";
import img9 from "../assets/gallery3.jpg";

const Gallery = () => { return (
<div className="p-10">
<h2 className="text-4xl font-bold text-center mb-8"> College Gallery
</h2>
 
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
<img src={img1} alt="hero" className="rounded-lg shadow-md" />
<img src={img2} alt="Library" className="rounded-lg shadow-md" />
<img src={img3} alt="Hostel" className="rounded-lg shadow-md" />
<img src={img4} alt="alumni" className="rounded-lg shadow-md" />
<img src={img5} alt="hero" className="rounded-lg shadow-md" />
<img src={img6} alt="alumni" className="rounded-lg shadow-md" />
<img src={img7} alt="gallery1" className="rounded-lg shadow-md" />
<img src={img8} alt="gallery2" className="rounded-lg shadow-md" />
<img src={img9} alt="gallery3" className="rounded-lg shadow-md" />
</div>
</div>
);
};


export default Gallery;
