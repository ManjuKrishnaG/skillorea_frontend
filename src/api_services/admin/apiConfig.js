export const ADMIN_ENDPOINTS = {
    
    READ_ADMIN: {
      url: '/admin/readAlladmin',
      method: 'GET',
    },

    READ_SINGLE_ADMIN: {
      url: '/admin/readadmin/:id',
      method: 'GET',
    },

    REGISTER_ADMIN: {
      url: '/admin/register',
      method: 'POST',
    },

    REMOVE_ADMIN: {
      url: '/admin/removeadmin/:id',
      method: 'DELETE',
    },

    UPDATE_ADMIN: {
      url: '/admin/editAdmin',
      method: 'PUT',
    },

    UPDATE_ADMIN_STATUS:{
      url:'/admin/editStatus',
      method:'PUT'
    }
   
  
  };