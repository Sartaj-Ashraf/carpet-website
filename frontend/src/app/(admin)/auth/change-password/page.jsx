"use client";
import React, { useState } from "react";
import { Lock, XCircle } from "lucide-react";
import { customChangePassword } from "@/services/authservices";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { ImCheckboxUnchecked } from "react-icons/im";
import { IoMdCheckbox } from "react-icons/io";

const AuthForm = ({
  title,
  fields,
  togglePasswordVisibility,
  showPasswords,
  onSubmit,
  buttonLabel,
  isLoading,
}) => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <form
        onSubmit={onSubmit}
        className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md"
      >
        <div className="text-center mb-6">
          <Lock className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        </div>

        {fields.map((field, idx) => (
          <div key={idx} className="mb-4">
            <label className="block text-gray-700 mb-2 font-medium">
              {field.label}
            </label>
            <div className="relative">
              <input
                type={field.showPassword ? "text" : field.type}
                name={field.name}
                value={field.value}
                onChange={field.onChange}
                required
                className="w-full p-3 pr-12 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary focus:outline-none transition-all"
                placeholder={`Enter ${field.label.toLowerCase()}`}
              />
            </div>
            {field.error && (
              <p className="text-red-500 text-sm mt-1 flex items-center">
                <XCircle className="w-4 h-4 mr-1" />
                {field.error}
              </p>
            )}
          </div>
        ))}

        <button
          type="button"
          onClick={togglePasswordVisibility}
          className=" text-gray-500 hover:text-gray-700 transition-colors flex items-center gap-2 mb-4"
        >
          <span>Show Passwords</span>
          {showPasswords ? (
            <IoMdCheckbox className="w-7 h-7 text-teal-500" />
          ) : (
            <ImCheckboxUnchecked className="w-5 h-5 text-teal-500" />
          )}
        </button>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary text-white py-3 rounded-xl hover:bg-cyan-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Updating...
            </>
          ) : (
            buttonLabel
          )}
        </button>
      </form>
    </div>
  );
};

const ChangePasswordPage = () => {
  const { toast } = useToast();
  const router = useRouter();

  // Form state with consistent naming
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Single toggle for all password fields
  const [showPasswords, setShowPasswords] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // Clear specific field error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Single toggle function for all password fields
  const togglePasswordVisibility = () => {
    setShowPasswords((prev) => !prev || !showPasswords);
  };

  const validateForm = () => {
    const newErrors = {};
    const { currentPassword, newPassword, confirmPassword } = form;

    if (!currentPassword.trim()) {
      newErrors.currentPassword = "Current password is required";
    }

    if (!newPassword.trim()) {
      newErrors.newPassword = "New password is required";
    } else if (newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
    }

    if (!confirmPassword.trim()) {
      newErrors.confirmPassword = "Please confirm your new password";
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = "Confirm password does not match";
    }

    if (currentPassword && newPassword && currentPassword === newPassword) {
      newErrors.newPassword =
        "New password must be different from current password";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});

    try {
      const { data, error } = await customChangePassword({
        oldPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      if (data) {
        toast({
          title: "Success",
          description: "Password updated successfully!",
        });

        // Reset form and hide passwords
        setForm({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
        });
        router.push("/auth/login");
        setShowPasswords(false);
      }
      if (error) {
        toast({
          title: "Error",
          description: error.response.data.message,
          variant: "destructive",
        });
        setErrors({
          currentPassword: error.response.data.message,
        });
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || "Error updating password";
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Clean field configuration
  const fields = [
    {
      label: "Old Password",
      type: "password",
      name: "currentPassword",
      value: form.currentPassword,
      onChange: handleChange,
      showPassword: showPasswords,
      error: errors.currentPassword,
    },
    {
      label: "New Password",
      type: "password",
      name: "newPassword",
      value: form.newPassword,
      onChange: handleChange,
      showPassword: showPasswords,
      error: errors.newPassword,
    },
    {
      label: "Confirm New Password",
      type: "password",
      name: "confirmPassword",
      value: form.confirmPassword,
      onChange: handleChange,
      showPassword: showPasswords,
      error: errors.confirmPassword,
    },
  ];

  return (
    <AuthForm
      title="Change Password"
      fields={fields}
      showPasswords={showPasswords}
      togglePasswordVisibility={togglePasswordVisibility}
      onSubmit={handleSubmit}
      buttonLabel="Update Password"
      isLoading={isLoading}
    />
  );
};

export default ChangePasswordPage;
