export const conf_prod = {
  services: {
    acall: {
      port: 3008,
      host: 'localhost',
      routes: {

        login: {
          baseURL: '',
          name : 'login',
          method: 'get'
        },
        lines_count_from_config:{
          baseURL: '/stats',
          name: 'lines-from-config',
          method: 'get'
        },
        calling_statistics: {
          baseURL: '/stats',
          name: 'calling-statistics',
          method: 'get'
        },
        expected_lines_count: {
          baseURL: '/stats',
          name: 'lines-expected',
          method: 'get'
        },
        actual_lines_count: {
          baseURL: '/stats',
          name: 'lines-actual',
          method: 'get'
        },
        change_lines_count: {
          baseURL: '/manipulations',
          name : 'set-lines',
          method: 'post'
        },
        autocalling_status: {
          baseURL: '/stats',
          name: 'acall-status',
          method: 'get',
          // payload_template: {
          //   id: Number,
          //
          // }
        },
        autocalling_stop: {
          baseURL: '/manipulations',
          name: 'stop-calling',
          method: 'get',
        },
        autocalling_start: {
          baseURL: '/manipulations',
          name: 'start-calling',
          method: 'get',
        },
        autocalling_forbid: {
          baseURL: '/manipulations',
          name: 'forbid-calling',
          method: 'get',
        },
        autocalling_permit: {
          baseURL: '/manipulations',
          name: 'permit-calling',
          method: 'get',
          // payload_template: {
          //   result: Boolean,
          //   description: String,
          //   ts: Date
          // }
        },

      }
    },
  },
};

export const conf_dev = {
  services: {
    acall: {
      port: 3000,
      host: 'localhost',
      routes: {

        login: {
          baseURL: '',
          name : 'login',
          method: 'post'
        },
        lines_count_from_config:{
          baseURL: '',
          name: 'lines-count-from-config',
          method: 'get'
        },
        actual_lines_count: {
          baseURL: '',
          name: 'actual-lines-count',
          method: 'get'
        },
        change_lines_count: {
          baseURL: '',
          name : 'change-lines-count',
          method: 'post'
        },
        autocalling_status: {
          baseURL: '',
          name: 'acall-status',
          method: 'get',
          // payload_template: {
          //   id: Number,
          //
          // }
        },
        autocalling_stop: {
          baseURL: '',
          name: 'stop-calling',
          method: 'get',
        },
        autocalling_start: {
          baseURL: '',
          name: 'start-calling',
          method: 'get',
        },
        autocalling_forbid: {
          baseURL: '',
          name: 'forbid-calling',
          method: 'get',
        },
        autocalling_permit: {
          baseURL: '',
          name: 'permit-calling',
          method: 'get',
          // payload_template: {
          //   result: Boolean,
          //   description: String,
          //   ts: Date
          // }
        },
        calling_statistics: {
          baseURL: '',
          name: 'calling-statistics',
          method: 'get'
        }

      }
    },
  },
};


