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


  const addPet = async (pet: NewPet) => {
    try {
      setError(null);

      const { error } = await createPet(pet);

      if (error) {
        setError(error);
        throw new Error(error);
      }

      await refreshPets();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to add pet";

      setError(message);
      throw err;
    }
  };

  const editPet = async (id: string, updates: PetUpdate) => {
    try {
      setError(null);

      const { error } = await updatePet(id, updates);

      if (error) {
        setError(error);
        throw new Error(error);
      }

      await refreshPets();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to update pet";

      setError(message);
      throw err;
    }
  };

  const removePet = async (id: string) => {
    try {
      setError(null);

      const { error } = await deletePet(id);

      if (error) {
        setError(error);
        throw new Error(error);
      }

      await refreshPets();
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to delete pet";

      setError(message);
      throw err;
    }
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
