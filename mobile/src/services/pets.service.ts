import type { NewPet, Pet, PetUpdate } from "../types/models";
import { supabase } from "./supabase";

export const getPets = async (): Promise<{
  data: Pet[];
  error: string | null;
}> => {
  const { data, error } = await supabase
    .from("pets")
    .select("*")
    .order("created_at")
    .overrideTypes<Pet[], { merge: false }>();

  if (error) {
    console.error("getPets Error:", error.message);
    return { data: [], error: "Couldn't load your pets. Please try again." };
  }
  return { data, error: null };
};

export const createPet = async (
  pet: NewPet,
): Promise<{ data: Pet | null; error: string | null }> => {
  const { data, error } = await supabase
    .from("pets")
    .insert(pet)
    .select()
    .single<Pet>();

  if (error) {
    console.error("createPet Error:", error.message);
    return { data: null, error: "Couldn't save your pet. Please try again." };
  }
  return { data, error: null };
};

export const updatePet = async (
  id: string,
  changes: PetUpdate,
): Promise<{ data: Pet | null; error: string | null }> => {
  const { data, error } = await supabase
    .from("pets")
    .update(changes)
    .eq("id", id)
    .select()
    .single<Pet>();
  if (error) {
    console.error("updatePet Error:", error.message);
    return { data: null, error: "Couldn't update your pet. Please try again." };
  }
  return { data, error: null };
};

export const deletePet = async (
  id: string,
): Promise<{ error: string | null }> => {
  const { error } = await supabase.from("pets").delete().eq("id", id);
  if (error) {
    console.error("deletePet Error:", error.message);
    return { error: "Couldn't delete your pet. Please try again." };
  }
  return { error: null };
};
