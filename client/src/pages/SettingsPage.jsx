import React, { useState } from 'react'
import { Button, Card, Input } from '../components/ui'
import { useAuth } from '../hooks/useAuth'

const SettingsPage = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [editMode, setEditMode] = useState(false)

  return (
    <div className='py-12'>
      <div className='container max-w-4xl'>
        <h1 className='font-heading text-4xl font-bold text-text-dark mb-8'>Settings</h1>

        <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-8'>
          {['profile', 'health', 'security', 'account'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`p-4 rounded-soft text-center transition-colors capitalize ${
                activeTab === tab
                  ? 'bg-rose text-white'
                  : 'bg-lavender text-text-dark hover:bg-lilac'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'profile' && (
          <Card>
            <h2 className='font-heading text-2xl font-bold text-text-dark mb-6'>Profile Settings</h2>
            {editMode ? (
              <form className='space-y-4'>
                <Input label='Name' defaultValue={user?.name} />
                <Input label='Email' type='email' defaultValue={user?.email} />
                <Input label='Avatar URL' placeholder='https://...' />
                <div className='flex gap-3'>
                  <Button onClick={() => setEditMode(false)} className='flex-1'>Save Changes</Button>
                  <Button variant='outline' onClick={() => setEditMode(false)} className='flex-1'>Cancel</Button>
                </div>
              </form>
            ) : (
              <div>
                <div className='mb-6 pb-6 border-b border-border'>
                  <p className='text-xs text-text-mid uppercase mb-2'>Name</p>
                  <p className='text-lg text-text-dark font-medium'>{user?.name}</p>
                </div>
                <div className='mb-6'>
                  <p className='text-xs text-text-mid uppercase mb-2'>Email</p>
                  <p className='text-lg text-text-dark font-medium'>{user?.email}</p>
                </div>
                <Button onClick={() => setEditMode(true)}>Edit Profile</Button>
              </div>
            )}
          </Card>
        )}

        {activeTab === 'health' && (
          <Card>
            <h2 className='font-heading text-2xl font-bold text-text-dark mb-6'>Health Preferences</h2>
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-text-dark mb-2'>Active Conditions</label>
                <p className='text-text-mid'>PCOS, Irregular Cycle</p>
              </div>
              <div>
                <label className='block text-sm font-medium text-text-dark mb-2'>Health Goals</label>
                <p className='text-text-mid'>Better Energy, Weight Management</p>
              </div>
              <Button>Update Health Info</Button>
            </div>
          </Card>
        )}

        {activeTab === 'security' && (
          <Card>
            <h2 className='font-heading text-2xl font-bold text-text-dark mb-6'>Security</h2>
            <div className='space-y-4'>
              <div className='pb-4 border-b border-border'>
                <h3 className='font-bold text-text-dark mb-2'>Change Password</h3>
                <p className='text-text-mid text-sm mb-4'>Update your password regularly to keep your account secure</p>
                <Button variant='outline'>Change Password</Button>
              </div>
              <div>
                <h3 className='font-bold text-text-dark mb-2'>Two-Factor Authentication</h3>
                <p className='text-text-mid text-sm'>Add an extra layer of security to your account</p>
              </div>
            </div>
          </Card>
        )}

        {activeTab === 'account' && (
          <Card>
            <h2 className='font-heading text-2xl font-bold text-text-dark mb-6'>Account</h2>
            <div className='bg-rose text-white p-4 rounded-soft mb-6'>
              <p className='font-bold mb-2'>⚠️ Danger Zone</p>
              <p className='text-sm mb-4'>Deleting your account is permanent and cannot be undone.</p>
              <Button variant='outline' className='border-white text-white hover:bg-mauve'>Delete Account</Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}

export default SettingsPage
