import { createActor } from "@/backend";
import type { ContactInput, ContactMessage } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

interface ContactActor {
  submitContact: (input: ContactInput) => Promise<ContactMessage>;
  getContacts: () => Promise<ContactMessage[]>;
}

export function useSubmitContact() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation<ContactMessage, Error, ContactInput>({
    mutationFn: async (input: ContactInput) => {
      if (!actor) throw new Error("Backend not ready");
      const contactActor = actor as unknown as ContactActor;
      if (typeof contactActor.submitContact !== "function") {
        throw new Error("submitContact not available");
      }
      return contactActor.submitContact(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contacts"] });
    },
  });
}

export function useGetContacts() {
  const { actor, isFetching } = useActor(createActor);

  return useQuery<ContactMessage[]>({
    queryKey: ["contacts"],
    queryFn: async () => {
      if (!actor) return [];
      const contactActor = actor as unknown as ContactActor;
      if (typeof contactActor.getContacts !== "function") return [];
      return contactActor.getContacts();
    },
    enabled: !!actor && !isFetching,
  });
}
