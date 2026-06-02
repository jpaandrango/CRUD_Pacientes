import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator, } from "@react-navigation/native-stack";
import PatientsScreen from "../screens/PatientsScreen";
import PatientFormScreen from "../screens/PatientsFormScreen";

const Stack =
    createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen
                    name="Pacientes"
                    component={PatientsScreen}
                />

                <Stack.Screen
                    name="Formulario"
                    component={PatientFormScreen}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}