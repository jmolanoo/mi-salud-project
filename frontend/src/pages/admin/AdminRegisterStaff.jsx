import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { useMutation, useQuery } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { adminService } from '../../api/services'
import { PageHeader, Button, Input, Select, Card, Tabs } from '../../components/ui'

export default function AdminRegisterStaff() {
  const { t } = useTranslation()
  const [tab, setTab] = useState('register')
  const [searchDoc, setSearchDoc] = useState('')
  const [submitted, setSubmitted] = useState('')
  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm()
  const selectedRole = watch('role')

  const { mutate: registerStaff, isPending } = useMutation({
    mutationFn: adminService.registerStaff,
    onSuccess: () => {
      toast.success(t('common.confirm'))
      reset()
    },
    onError: () => toast.error(t('common.error')),
  })

  const { data: foundUsers } = useQuery({
    queryKey: ['admin-search-user', submitted],
    queryFn: () => submitted ? adminService.searchUser(submitted).then((r) => r.data) : Promise.resolve([]),
    enabled: !!submitted,
  })

  const assignForm = useForm()
  const assignRole = assignForm.watch('newRole')

  const { mutate: assignRoleMutation, isPending: assigning } = useMutation({
    mutationFn: adminService.assignRole,
    onSuccess: () => { toast.success(t('common.confirm')); assignForm.reset() },
    onError: () => toast.error(t('common.error')),
  })

  const tabs = [
    { key: 'register', label: t('admin.staff.registerTitle') },
    { key: 'assign', label: t('admin.staff.assignRole') },
  ]

  return (
    <div className="animate-slide-up space-y-6">
      <PageHeader title={t('nav.registerStaff')} />
      <Tabs tabs={tabs} active={tab} onChange={setTab} />

      {tab === 'register' && (
        <Card className="max-w-2xl">
          <h2 className="font-semibold text-dark-800 mb-5">{t('admin.staff.registerNew')}</h2>
          <form onSubmit={handleSubmit((d) => registerStaff(d))} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label={t('admin.staff.firstName')} {...register('firstName', { required: true })} />
              <Input label={t('admin.staff.lastName')} {...register('lastName', { required: true })} />
              <Select label={t('auth.documentType')} {...register('documentType', { required: true })}>
                <option value="cc">{t('auth.cc')}</option>
                <option value="ti">{t('auth.ti')}</option>
                <option value="ce">{t('auth.ce')}</option>
              </Select>
              <Input label={t('user.profile.documentNumber')} {...register('documentNumber', { required: true })} />
              <Select label={t('user.profile.gender')} {...register('gender', { required: true })}>
                <option value="Male">{t('user.genders.Male')}</option>
                <option value="Female">{t('user.genders.Female')}</option>
              </Select>
              <Input label={t('admin.staff.phone')} {...register('phoneNumber', { required: true })} />
              <Input label={t('admin.staff.email')} type="email" {...register('email', { required: true })} />
              <Input label={t('admin.staff.password')} type="password" {...register('password', { required: true })} />
              <Input label={t('admin.staff.address')} {...register('address', { required: true })} />
              <Input label={t('admin.staff.department')} {...register('department', { required: true })} />
              <Input label={t('admin.staff.city')} {...register('city', { required: true })} />
              <Select label={t('admin.staff.role')} {...register('role', { required: true })}>
                <option value="ROLE_SUPPORT_STAFF">{t('admin.staff.supportStaffRole')}</option>
                <option value="ROLE_MEDICAL_STAFF">{t('admin.staff.medicalStaffRole')}</option>
              </Select>

              {selectedRole === 'ROLE_MEDICAL_STAFF' && (
                <>
                  <Select label={t('admin.staff.specialty')} {...register('medicalSpecialty')}>
                    <option value="GENERAL">{t('admin.staff.general')}</option>
                    <option value="DENTISTRY">{t('admin.staff.dentistry')}</option>
                    <option value="LABORATORY">{t('admin.staff.laboratory')}</option>
                    <option value="SPECIALIST">{t('admin.staff.specialist')}</option>
                  </Select>
                  <Input label={t('admin.staff.horaryStart')} type="time" {...register('horaryStart')} />
                  <Input label={t('admin.staff.horaryEnd')} type="time" {...register('horaryEnd')} />
                </>
              )}
            </div>

            <div className="pt-2">
              <Button type="submit" loading={isPending}>{t('admin.staff.register')}</Button>
            </div>
          </form>
        </Card>
      )}

      {tab === 'assign' && (
        <Card className="max-w-lg">
          <h2 className="font-semibold text-dark-800 mb-5">{t('admin.staff.assignRoleTitle')}</h2>

          <div className="flex gap-3 mb-6">
            <input
              className="input-field flex-1"
              placeholder={t('admin.staff.searchDoc')}
              value={searchDoc}
              onChange={(e) => setSearchDoc(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && setSubmitted(searchDoc)}
            />
            <Button onClick={() => setSubmitted(searchDoc)}>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </Button>
          </div>

          {foundUsers?.length > 0 && (
            <form
              onSubmit={assignForm.handleSubmit((d) => assignRoleMutation(d))}
              className="space-y-4"
            >
              <Select label={t('common.name')} {...assignForm.register('patientId', { required: true })}>
                {foundUsers.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.firstName} {u.lastName} — {u.documentNumber}
                  </option>
                ))}
              </Select>
              <Select label={t('admin.staff.role')} {...assignForm.register('newRole', { required: true })}>
                <option value="ROLE_SUPPORT_STAFF">{t('admin.staff.supportStaffRole')}</option>
                <option value="ROLE_MEDICAL_STAFF">{t('admin.staff.medicalStaffRole')}</option>
              </Select>
              {assignRole === 'ROLE_MEDICAL_STAFF' && (
                <Select label={t('admin.staff.specialty')} {...assignForm.register('medicalSpecialty')}>
                  <option value="GENERAL">{t('admin.staff.general')}</option>
                  <option value="DENTISTRY">{t('admin.staff.dentistry')}</option>
                  <option value="LABORATORY">{t('admin.staff.laboratory')}</option>
                  <option value="SPECIALIST">{t('admin.staff.specialist')}</option>
                </Select>
              )}
              <Button type="submit" loading={assigning}>{t('admin.staff.assignRoleBtn')}</Button>
            </form>
          )}

          {submitted && foundUsers?.length === 0 && (
            <p className="text-sm text-dark-800/50 text-center py-4">{t('common.noData')}</p>
          )}
        </Card>
      )}
    </div>
  )
}
