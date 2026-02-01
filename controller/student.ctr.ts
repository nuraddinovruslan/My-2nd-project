import type { NextFunction, Request, Response } from "express"
import { Student } from "../model/student.model.js"
import type { CreateStudentDTO, UpdateStudentDTO } from "../dto/student.dto.js"

Student.sync({force: false})

export const getAllStudents = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const student = await Student.findAll()
        res.status(200).json(student)
    }catch (error: any) {
        res.status(500).send({message: error.message})
    } 
}

export const addStudents = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {full_name, phone_number, profession, parent_name, parent_number, image_url} = req.body as CreateStudentDTO
        
        await Student.create({full_name, phone_number, profession, parent_name, parent_number, image_url})
        res.status(201).json({message: "Student created successfully"})
    }catch (error: any) {
        res.status(500).send({message: error.message})
    } 
}

export const UpdateStudents = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {id} = req.params 
        const {full_name, phone_number, profession, parent_name, parent_number, image_url} = req.body as UpdateStudentDTO

        const newId = Number (id as string)
        const foundedSstudent = await Student.findByPk(newId)

        if(!foundedSstudent){
            return res.status(404).json({message: "Student not found"})
        }

        await Student.update({full_name, phone_number, profession, parent_name, parent_number, image_url}, {where: {id: newId}})

        res.status(200).json({message: "Updated successfully"})
    }catch (error: any) {
        res.status(500).send({message: error.message})
    } 
}

export const DeleteStudents = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {id} = req.params

        const newId = Number (id as string)

        const foundedstudent = await Student.findByPk(newId)

        if(!foundedstudent){
            return res.status(404).json({message: "Student not found"})
        }
        await Student.destroy({where: {id: newId}})

        res.status(200).json({message: "Deleted successfully"})
    }catch (error: any) {
        res.status(500).send({message: error.message})
    } 
}
