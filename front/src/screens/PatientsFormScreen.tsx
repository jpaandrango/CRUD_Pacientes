import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import { Button, TextInput, Menu, Divider, Text, } from "react-native-paper";
import { createPatient, updatePatient, } from "../services/api";

const bloodTypes = [
    "O+",
    "O-",
    "A+",
    "A-",
    "B+",
    "B-",
    "AB+",
    "AB-",
];

export default function PatientFormScreen({
    navigation,
    route,
}: any) {
    const patient = route.params?.patient;

    const [
        nombre_completo,
        setNombreCompleto,
    ] = useState(
        patient?.nombre_completo || ""
    );

    const [edad, setEdad] = useState(
        patient?.edad?.toString() || ""
    );

    const [
        correo_electronico,
        setCorreoElectronico,
    ] = useState(
        patient?.correo_electronico || ""
    );

    const [
        fecha_nacimiento,
        setFechaNacimiento,
    ] = useState(
        patient?.fecha_nacimiento || ""
    );

    const [
        tipo_sangre,
        setTipoSangre,
    ] = useState(
        patient?.tipo_sangre || "O+"
    );

    const [menuVisible, setMenuVisible] =
        useState(false);

    async function save() {
        const payload = {
            nombre_completo,
            edad: Number(edad),
            correo_electronico,
            fecha_nacimiento,
            tipo_sangre,
        };

        try {
            if (patient?.id) {
                await updatePatient(
                    patient.id,
                    payload
                );
            } else {
                await createPatient(
                    payload
                );
            }

            navigation.goBack();
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <ScrollView
            contentContainerStyle={{
                padding: 20,
            }}
        >
            <Text
                variant="headlineSmall"
                style={{
                    marginBottom: 20,
                }}
            >
                {patient
                    ? "Editar Paciente"
                    : "Registro de Paciente"}
            </Text>

            <TextInput
                label="Nombre Completo"
                mode="outlined"
                value={nombre_completo}
                onChangeText={
                    setNombreCompleto
                }
                style={{
                    marginBottom: 15,
                }}
            />

            <TextInput
                label="Edad"
                mode="outlined"
                keyboardType="numeric"
                value={edad}
                onChangeText={setEdad}
                style={{
                    marginBottom: 15,
                }}
            />

            <TextInput
                label="Correo Electrónico"
                mode="outlined"
                keyboardType="email-address"
                autoCapitalize="none"
                value={correo_electronico}
                onChangeText={
                    setCorreoElectronico
                }
                style={{
                    marginBottom: 15,
                }}
            />

            <TextInput
                label="Fecha de Nacimiento"
                mode="outlined"
                placeholder="2000-05-15"
                value={fecha_nacimiento}
                onChangeText={
                    setFechaNacimiento
                }
                style={{
                    marginBottom: 15,
                }}
            />

            <View
                style={{
                    marginBottom: 25,
                }}
            >
                <Text
                    variant="labelLarge"
                    style={{
                        marginBottom: 8,
                    }}
                >
                    Tipo de Sangre
                </Text>

                <Menu
                    visible={menuVisible}
                    onDismiss={() =>
                        setMenuVisible(false)
                    }
                    anchor={
                        <Button
                            mode="outlined"
                            onPress={() =>
                                setMenuVisible(true)
                            }
                        >
                            {tipo_sangre} ▼
                        </Button>
                    }
                >
                    {bloodTypes.map(
                        (type) => (
                            <Menu.Item
                                key={type}
                                title={type}
                                onPress={() => {
                                    setTipoSangre(
                                        type
                                    );

                                    setMenuVisible(
                                        false
                                    );
                                }}
                            />
                        )
                    )}

                    <Divider />
                </Menu>
            </View>

            <Button
                mode="contained"
                onPress={save}
            >
                {patient
                    ? "Actualizar Paciente"
                    : "Guardar Paciente"}
            </Button>
        </ScrollView>
    );
}