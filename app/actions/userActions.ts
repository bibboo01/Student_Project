'use server';

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";

// Get all users
export async function getUsers() {
  try {
    const users = await prisma.user.findMany({
      include: {
        role: true,
      },
    });
    return { success: true, users };
  } catch (error) {
    console.error('Error fetching users:', error);
    return { success: false, error: 'Failed to fetch users' };
  }
}

// Update user
export async function updateUser(userId: string, formData: FormData) {
  try {
    const username = formData.get('username') as string;
    const roleId = formData.get('roleId') as string;

    if (!username || !roleId) {
      throw new Error('Missing required fields');
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        username,
        roleId,
      },
      include: {
        role: true,
      },
    });

    revalidatePath('/admin');
    return { success: true, user };
  } catch (error) {
    console.error('Error updating user:', error);
    return { success: false, error: 'Failed to update user' };
  }
}

// Delete user
export async function deleteUser(userId: string) {
  try {
    await prisma.user.delete({
      where: { id: userId },
    });

    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    console.error('Error deleting user:', error);
    return { success: false, error: 'Failed to delete user' };
  }
}

// Update user role
export async function updateUserRole(userId: string, formData: FormData) {
  try {
    const roleId = formData.get('roleId') as string;

    if (!roleId) {
      throw new Error('Role ID is required');
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        roleId,
      },
      include: {
        role: true,
      },
    });

    revalidatePath('/admin');
    return { success: true, user };
  } catch (error) {
    console.error('Error updating user role:', error);
    return { success: false, error: 'Failed to update user role' };
  }
}

// Change user password
export async function changePassword(userId: string, formData: FormData) {
  try {
    const currentPassword = formData.get('currentPassword') as string;
    const newPassword = formData.get('newPassword') as string;
    const confirmPassword = formData.get('confirmPassword') as string;

    if (!currentPassword || !newPassword || !confirmPassword) {
      return { success: false, error: 'กรุณากรอกข้อมูลให้ครบถ้วน' };
    }

    if (newPassword !== confirmPassword) {
      return { success: false, error: 'รหัสผ่านใหม่ไม่ตรงกัน' };
    }

    if (newPassword.length < 6) {
      return { success: false, error: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร' };
    }

    // Get current user data
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return { success: false, error: 'ไม่พบข้อมูลผู้ใช้' };
    }

    // Verify current password
    const isCurrentPasswordValid = await bcrypt.compare(currentPassword, user.password);
    if (!isCurrentPasswordValid) {
      return { success: false, error: 'รหัสผ่านปัจจุบันไม่ถูกต้อง' };
    }

    // Hash new password
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    // Update password
    await prisma.user.update({
      where: { id: userId },
      data: {
        password: hashedNewPassword,
      },
    });

    revalidatePath('/profile');
    return { success: true, message: 'เปลี่ยนรหัสผ่านสำเร็จ' };
  } catch (error) {
    console.error('Error changing password:', error);
    return { success: false, error: 'เกิดข้อผิดพลาดในการเปลี่ยนรหัสผ่าน' };
  }
}