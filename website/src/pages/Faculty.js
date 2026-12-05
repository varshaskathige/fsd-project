const Faculty = () => { const faculty = [
{ name: "Dr. A. Kumar", dept: "Computer Science" },
{ name: "Mrs. S. Lakshmi", dept: "Civil Engineering" },
{ name: "Mr. R. Sharma", dept: "Electronics" }
];


return (
<div className="p-10">
<h2 className="text-4xl font-bold text-center mb-8">Faculty</h2>


<div className="grid md:grid-cols-3 gap-6">
{faculty.map((f, index) => (
<div key={index} className="p-6 shadow rounded-lg text-center">
 
<div className="h-24 w-24 mx-auto rounded-full bg-blue-200 mb-4"
/>
<h3 className="font-bold">{f.name}</h3>
<p className="text-gray-600">{f.dept}</p>
</div>
))}
</div>
</div>
);
};


export default Faculty;
