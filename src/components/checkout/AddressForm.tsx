"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import type { CheckoutAddress } from "@/types";

const schema = z.object({
  firstName: z.string().min(1, "Pflichtfeld"),
  lastName: z.string().min(1, "Pflichtfeld"),
  company: z.string().optional(),
  street: z.string().min(1, "Pflichtfeld"),
  houseNo: z.string().min(1, "Pflichtfeld"),
  city: z.string().min(1, "Pflichtfeld"),
  postalCode: z.string().min(4, "Ungültige PLZ"),
  country: z.string().default("DE"),
});

interface Props {
  onSubmit: (data: CheckoutAddress) => void;
}

export function AddressForm({ onSubmit }: Props) {
  const t = useTranslations("checkout");
  const tc = useTranslations("common");
  const { register, handleSubmit, formState: { errors } } = useForm<CheckoutAddress>({
    resolver: zodResolver(schema),
    defaultValues: { country: "DE" },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card p-6 space-y-4">
      <h2 className="font-semibold text-gray-900 text-lg">{t("addressTitle")}</h2>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">{t("firstName")}</label>
          <input {...register("firstName")} className="input" placeholder="Max" />
          {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName.message}</p>}
        </div>
        <div>
          <label className="label">{t("lastName")}</label>
          <input {...register("lastName")} className="input" placeholder="Mustermann" />
          {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName.message}</p>}
        </div>
      </div>
      <div>
        <label className="label">{`${t("company")} (${tc("optional")})`}</label>
        <input {...register("company")} className="input" placeholder="Musterfirma GmbH" />
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <label className="label">{t("street")}</label>
          <input {...register("street")} className="input" placeholder="Musterstraße" />
          {errors.street && <p className="text-xs text-red-500 mt-1">{errors.street.message}</p>}
        </div>
        <div>
          <label className="label">{t("houseNo")}</label>
          <input {...register("houseNo")} className="input" placeholder="12" />
          {errors.houseNo && <p className="text-xs text-red-500 mt-1">{errors.houseNo.message}</p>}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">{t("postalCode")}</label>
          <input {...register("postalCode")} className="input" placeholder="10115" />
          {errors.postalCode && <p className="text-xs text-red-500 mt-1">{errors.postalCode.message}</p>}
        </div>
        <div>
          <label className="label">{t("city")}</label>
          <input {...register("city")} className="input" placeholder="Berlin" />
          {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city.message}</p>}
        </div>
      </div>
      <div>
        <label className="label">{t("country")}</label>
        <select {...register("country")} className="input">
          <option value="DE">{t("countries.DE")}</option>
          <option value="AT">{t("countries.AT")}</option>
          <option value="CH">{t("countries.CH")}</option>
          <option value="FR">{t("countries.FR")}</option>
          <option value="NL">{t("countries.NL")}</option>
          <option value="BE">{t("countries.BE")}</option>
          <option value="IT">{t("countries.IT")}</option>
          <option value="ES">{t("countries.ES")}</option>
        </select>
      </div>
      <button type="submit" className="btn-primary w-full justify-center">
        {t("continueToPayment")}
      </button>
    </form>
  );
}
