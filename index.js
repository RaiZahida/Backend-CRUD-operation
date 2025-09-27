import express from 'express';
const app=express();
app.use(express.json());

const students=[
    {
        id:1,
        name:"John Doe",
        age:20,
        major:"Computer Science"
    },
    {
        id:2,
        name:"Jane Smith",
        age:22,
        major:"Mathematics"
    }
]

app.get('/students', (req,res)=>{
    console.log("Get request received");
   res.json(students);
})
app.post('/students',(req,res)=>{
    const newStudent = { ...req.body }; // <-- Add unique id
    console.log(newStudent)
    students.push(newStudent);
    res.json(newStudent);

})

app.put('/students/:id',(req,res)=>{
    const studentId=parseInt(req.params.id)
    console.log(studentId)
   const student= students.find(s=>
        s.id===studentId
)
    if(!student){
        res.json({message:"Student not found" })
    }
    const updatedstudent={...req.body}
    Object.assign(student,updatedstudent)
    res.json({message:"Student updated successfully",student})
})

app.delete('/students/:id',(req,res)=>{
    const studentId=parseInt(req.params.id)
    const index= students.findIndex(s=>s.id===studentId)
    const deletedstudent=students.splice(index,1)
    res.json({
        message:"Student deleted successfully",
        deletedstudent
    })
    if(index==-1){
res.json({
    message:'Error in deleting students '
})
    }
})

app.listen(5000,()=>{
    console.log("Server is running on port 5000");
})
