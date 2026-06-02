import { Patient } from "../types/Patient";

const API_URL = "http://192.168.100.8:3000";


export async function getPatients() {
    const response =
        await fetch(
            `${API_URL}/pacientes`
        );

    const data =
        await response.json();

    console.log(
        "PACIENTES:",
        data
    );

    return data;
}

export async function createPatient(
    patient: Patient
) {
    const response = await fetch(
        `${API_URL}/pacientes`,
        {
            method: "POST",
            headers: {
                "Content-Type":
                    "application/json",
            },
            body: JSON.stringify(
                patient
            ),
        }
    );

    return response.json();
}

export async function updatePatient(
    id: number,
    patient: Patient
) {
    const response = await fetch(
        `${API_URL}/pacientes/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type":
                    "application/json",
            },
            body: JSON.stringify(
                patient
            ),
        }
    );

    return response.json();
}

export async function deletePatient(
    id: number
) {
    const response = await fetch(
        `${API_URL}/pacientes/${id}`,
        {
            method: "DELETE",
        }
    );

    return response.json();
}