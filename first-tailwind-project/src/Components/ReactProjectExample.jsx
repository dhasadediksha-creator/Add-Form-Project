    import { useState, useEffect } from "react";
    import { FaEdit, FaTrash } from "react-icons/fa"; 


    function ReactProjectExample() {
    const [showPopup, setShowPopup] = useState(false);
    const [employees, setEmployees] = useState([]);
    const [editIndex, setEditIndex] = useState(null); 

    const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    city: "",
    });

  
    useEffect(() => {
    const savedEmployees = localStorage.getItem("employees");
    if (savedEmployees) {
      setEmployees(JSON.parse(savedEmployees));
    }
    }, []);

    const handleChange = (e) => {
    setFormData({
    ...formData,
    [e.target.name]: e.target.value,
    });
    };

  
    const handleSubmit = (e) => {
    e.preventDefault();

    let updatedEmployees;

    if (editIndex !== null) {
      
      updatedEmployees = [...employees];
      updatedEmployees[editIndex] = formData;
    } else {
      
      updatedEmployees = [...employees, formData];
    }

    setEmployees(updatedEmployees);
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));

    setFormData({ name: "", mobile: "", city: "" });
    setEditIndex(null);
    setShowPopup(false);
    };

  
    const handleDelete = (index) => {
    const updatedEmployees = employees.filter((_, i) => i !== index);
    setEmployees(updatedEmployees);
    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
    };

  
    const handleEdit = (emp, index) => {  
    setFormData(emp);
    setEditIndex(index);
    setShowPopup(true);
    };

    return (
    <div className="p-10">
    <button
    onClick={() => {
    setFormData({ name: "", mobile: "", city: "" });
    setEditIndex(null);
    setShowPopup(true);
    }}
    className="bg-blue-600 text-white px-4 py-2 rounded" >
    Add Employee
    </button>

      
      
    {showPopup && (
    <div className="flex items-center justify-center">
    <div className="bg-white p-6 rounded w-96 border-2 border-black">
    <h2 className="text-xl font-bold mb-4">
    {editIndex !== null ? "Edit Employee" : "Add Employee"}
    </h2>

    <form onSubmit={handleSubmit} className="space-y-3">
    <input
    type="text"
    name="name"
    placeholder="Employee Name"
    value={formData.name}
    onChange={handleChange}
    className="w-full border p-2 rounded"
    required/>


    <input
    type="text"
    name="mobile"
    placeholder="Mobile"
    value={formData.mobile}
    onChange={handleChange}
    className="w-full border p-2 rounded"
    required/>


    <input
    type="text"
    name="city"
    placeholder="City"
    value={formData.city}
    onChange={handleChange}
    className="w-full border p-2 rounded"
    required/>

              
    <div className="flex justify-end">
    <button
    type="submit"
    className="bg-green-600 text-white px-4 py-2 rounded">
    {editIndex !== null ? "Update" : "Submit"}
    </button>
    </div>
    </form>
    </div>
    </div>
     )}

      
    {employees.length > 0 && (
    <table className="mt-6 w-full border">
    <thead className="bg-gray-200">
    <tr>
    <th className="border p-2">Name</th>
    <th className="border p-2">Mobile</th>
    <th className="border p-2">City</th>
    <th className="border p-2 text-center">Action</th> {/* Action column */}
    </tr>
    </thead>
    <tbody>
    {employees.map((emp, index) => (
    <tr key={index}>
    <td className="border p-2">{emp.name}</td>
    <td className="border p-2">{emp.mobile}</td>
    <td className="border p-2">{emp.city}</td>
    <td className="border p-2 text-center">
    <div className="flex justify-center gap-4">
                    

    <FaEdit
    className="text-blue-600 cursor-pointer"
    title="Edit"
    onClick={() => handleEdit(emp, index)}/>

                    
    <FaTrash
    className="text-red-600 cursor-pointer"
    title="Delete"
    onClick={() => handleDelete(index)}/>
    </div>
    </td>
    </tr>
    ))}
    </tbody>
    </table>
    )}
    </div>
    );
    }

    export default ReactProjectExample;
