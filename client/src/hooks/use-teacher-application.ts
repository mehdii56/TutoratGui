import { useMutation } from "@tanstack/react-query";
import { api, type TeacherApplicationInput } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";

export function useTeacherApplication() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: TeacherApplicationInput) => {
      const res = await fetch(api.teachers.apply.path, {
        method: api.teachers.apply.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Impossible d'envoyer la candidature");
      }

      return api.teachers.apply.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Candidature envoyée !",
        description: "Nous revenons vers vous sous 24h.",
      });
    },
    onError: (error) => {
      toast({
        title: "Erreur",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
