import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { Pet, NewPet, PetUpdate } from "../types/models";
import { useAuth } from "./AuthContext";

import {
  getPets,
  createPet,
  updatePet,
  deletePet,
} from "../services/pets.service";

interface PetsContextType {
  pets: Pet[];
  loading: boolean;
  error: string | null;
  refreshPets: () => Promise<void>;
  addPet: (pet: NewPet) => Promise<void>;
  editPet: (id: string, updates: PetUpdate) => Promise<void>;
  removePet: (id: string) => Promise<void>;
}

const PetsContext = createContext<PetsContextType | undefined>(undefined);

interface PetsProviderProps {
  children: ReactNode;
}

export function PetsProvider({ children }: PetsProviderProps) {
  const { session } = useAuth();

  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load pets and manage only loading-related errors.
  const refreshPets = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await getPets();

      if (error) {
        setError(error);
        return;
      }

      setPets(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load pets";

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  // Add a new pet.
  const addPet = async (pet: NewPet) => {
    const { error } = await createPet(pet);

    if (error) {
      throw new Error(error);
    }

    await refreshPets();
  };

  // Update an existing pet.
  const editPet = async (id: string, updates: PetUpdate) => {
    const { error } = await updatePet(id, updates);

    if (error) {
      throw new Error(error);
    }

    await refreshPets();
  };

  // Delete an existing pet.
  const removePet = async (id: string) => {
    const { error } = await deletePet(id);

    if (error) {
      throw new Error(error);
    }

    await refreshPets();
  };

  useEffect(() => {
    if (session) {
      refreshPets();
    } else {
      setPets([]);
      setError(null);
      setLoading(false);
    }
  }, [session]);

  return (
    <PetsContext.Provider
      value={{
        pets,
        loading,
        error,
        refreshPets,
        addPet,
        editPet,
        removePet,
      }}
    >
      {children}
    </PetsContext.Provider>
  );
}

export function usePets() {
  const context = useContext(PetsContext);

  if (!context) {
    throw new Error("usePets must be used inside PetsProvider");
  }

  return context;
}
