const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue'), meta: { requiresAuth: true } },
      {
        path: '/profile',
        component: () => import('pages/initialProject/users/ProfileUserPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/modulesMains',
        component: () => import('src/pages/initialProject/accessConfig/ModulesMains.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/categoryusersroles',
        component: () => import('src/pages/initialProject/CategoryRolesUserPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/users',
        component: () => import('src/pages/initialProject/users/UserPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/ubigeo',
        component: () => import('src/pages/initialProject/UbigeoPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/type-ies',
        component: () => import('src/pages/typeIES/TypeIEPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/education-grades',
        component: () => import('src/pages/educationGrades/EducationGradesPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/students',
        component: () => import('src/pages/students/StudentsPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/academic-years',
        component: () => import('src/pages/academicYears/AcademicYearsPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/educational-institutionals',
        component: () =>
          import('src/pages/educationalInstitutions/EducationalInstitutionalPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/tests',
        component: () => import('src/pages/tests/TestsPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/attention-forms',
        component: () => import('src/pages/attentionForms/AttentionFormsPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/institution-characteristics',
        component: () =>
          import('src/pages/institutionCharacteristics/InstitutionCharacteristicsPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/management-types',
        component: () => import('src/pages/managementTypes/ManagementTypesPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/subjects',
        component: () => import('src/pages/subjects/SubjectsPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/register-answers',
        component: () => import('src/pages/answers/AnswersPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: '/monitor-ies',
        component: () =>
          import('src/pages/educationalInstitutions/EducationalInstitutionalPageMonitor.vue'),
        meta: { requiresAuth: true },
      },
    ],
  },
  {
    path: '/login',
    component: () => import('src/pages/initialProject/LoginPage.vue'),
  },
  {
    path: '/eproeh-resultados',
    component: () => import('src/pages/reports/GeneralPublicReport.vue'),
  },
  {
    path: '/recovery',
    component: () => import('src/pages/initialProject/RecoveryPassword.vue'),
  },
  {
    path: '/registeruser',
    component: () => import('src/pages/initialProject/RegisterUser.vue'),
  },
  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
