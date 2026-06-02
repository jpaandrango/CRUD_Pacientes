import React, { useState, useCallback, } from "react";
import { View, FlatList, } from "react-native";
import { Button, Text, Portal, Dialog, } from "react-native-paper";
import { useFocusEffect, } from "@react-navigation/native";
import PatientCard from "../components/PatientCard";
import { getPatients, deletePatient, } from "../services/api";
import { Patient } from "../types/Patient";

export default function PatientsScreen({
    navigation,
}: any) {
    const [patients, setPatients] =
        useState<Patient[]>([]);

    const [visible, setVisible] =
        useState(false);

    const [selectedId, setSelectedId] =
        useState<number | null>(null);

    async function loadPatients() {
        try {
            const data =
                await getPatients();

            setPatients(data);
        } catch (error) {
            console.error(error);
        }
    }

    useFocusEffect(
        useCallback(() => {
            loadPatients();
        }, [])
    );

    function confirmDelete(
        id: number
    ) {
        setSelectedId(id);
        setVisible(true);
    }

    async function executeDelete() {
        if (!selectedId) return;

        try {
            await deletePatient(
                selectedId
            );

            await loadPatients();

            setVisible(false);

            setSelectedId(null);
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <View
            style={{
                flex: 1,
                padding: 15,
            }}
        >
            <Button
                mode="contained"
                icon="plus"
                onPress={() =>
                    navigation.navigate(
                        "Formulario"
                    )
                }
            >
                Nuevo Paciente
            </Button>

            {patients.length === 0 && (
                <Text
                    style={{
                        marginTop: 20,
                        textAlign: "center",
                    }}
                >
                    No hay pacientes registrados
                </Text>
            )}

            <FlatList
                style={{
                    marginTop: 20,
                }}
                data={patients}
                keyExtractor={(item) =>
                    String(item.id)
                }
                renderItem={({ item }) => (
                    <PatientCard
                        patient={item}
                        onEdit={() =>
                            navigation.navigate(
                                "Formulario",
                                {
                                    patient: item,
                                }
                            )
                        }
                        onDelete={() =>
                            confirmDelete(
                                item.id!
                            )
                        }
                    />
                )}
            />

            <Portal>
                <Dialog
                    visible={visible}
                    onDismiss={() =>
                        setVisible(false)
                    }
                >
                    <Dialog.Title>
                        Eliminar paciente
                    </Dialog.Title>

                    <Dialog.Content>
                        <Text>
                            ¿Desea eliminar este
                            paciente?
                        </Text>
                    </Dialog.Content>

                    <Dialog.Actions>
                        <Button
                            onPress={() =>
                                setVisible(false)
                            }
                        >
                            Cancelar
                        </Button>

                        <Button
                            onPress={
                                executeDelete
                            }
                        >
                            Eliminar
                        </Button>
                    </Dialog.Actions>
                </Dialog>
            </Portal>
        </View>
    );
}