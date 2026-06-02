import React from "react";
import { Card, Text, Button, } from "react-native-paper";

import { Patient } from "../types/Patient";

interface Props {
    patient: Patient;
    onEdit: () => void;
    onDelete: () => void;
}

export default function PatientCard({
    patient,
    onEdit,
    onDelete,
}: Props) {
    return (
        <Card
            mode="elevated"
            style={{
                marginBottom: 15,
            }}
        >
            <Card.Content>
                <Text variant="titleLarge">
                    {patient.nombre_completo}
                </Text>

                <Text>
                    Edad: {patient.edad}
                </Text>

                <Text>
                    Correo:
                    {" "}
                    {patient.correo_electronico}
                </Text>

                <Text>
                    Tipo de sangre:
                    {" "}
                    {patient.tipo_sangre}
                </Text>

                <Text>
                    Fecha nacimiento:
                    {" "}
                    {patient.fecha_nacimiento}
                </Text>

                <Button
                    mode="contained-tonal"
                    icon="pencil"
                    onPress={onEdit}
                    style={{
                        marginTop: 10,
                    }}
                >
                    Editar
                </Button>

                <Button
                    mode="outlined"
                    icon="delete"
                    onPress={onDelete}
                    style={{
                        marginTop: 10,
                    }}
                >
                    Eliminar
                </Button>
            </Card.Content>
        </Card>
    );
}