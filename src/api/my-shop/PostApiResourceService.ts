import {
  PostDto,
  Author,
  CommonResultDtoPostDto,
  CommonResultDtoPostLandingPageDto,
  PostLandingPageDto,
  PostBySlugChildDto,
  CategoryPostGroupDto,
  ProjectInformationChildDto,
  BasePagedInputDto,
  DateRangeDto,
  ExportPagedInput,
  CommonResultDtoPostByViewsDto,
  PostByViewsDto,
  PostPagedInputDto,
  EnumPostPagedInputDtoApprovalStatus,
  CommonResultDtoPostByCategorySlugDto,
  PostByCategorySlugDto,
  EnumPostByCategorySlugDtoApprovalStatus,
  BasePagedResultDtoPostPostDto,
  PostPostDto,
  EnumPostPostDtoApprovalStatus,
  CommonResultDtoInteger,
  CommonResultDtoBoolean,
  CommonResultDtoPostBySlugDto,
  PostBySlugDto,
  EnumPostBySlugDtoApprovalStatus,
  IList,
  List,
  IListResult,
  ListResultDto,
  IPagedResult,
  PagedResultDto,
  Dictionary,
  IDictionary,
  IRequestOptions,
  IRequestConfig,
  getConfigs,
  axios,
  basePath
} from './index.defs';

export class PostApiResourceService {
  /** Generate by swagger-axios-codegen */
  // @ts-nocheck
  /* eslint-disable */

  /**
   *
   */
  static comments(
    params: {
      /**  */
      postId: string;
      /**  */
      content: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/{postId}/comments';
      url = url.replace('{postId}', params['postId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);
      configs.params = { content: params['content'] };

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static reply(
    params: {
      /**  */
      postId: string;
      /**  */
      commentId: string;
      /**  */
      content: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<any> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/{postId}/comments/{commentId}/reply';
      url = url.replace('{postId}', params['postId'] + '');
      url = url.replace('{commentId}', params['commentId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);
      configs.params = { content: params['content'] };

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static update(
    params: {
      /** requestBody */
      body?: PostDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPostDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static remove(
    params: {
      /**  */
      removeId: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPostDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/remove/{removeId}';
      url = url.replace('{removeId}', params['removeId'] + '');

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPostsLandingPage(options: IRequestOptions = {}): Promise<CommonResultDtoPostLandingPageDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/get-posts-landing-page';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPostByViews(
    params: {
      /** requestBody */
      body?: BasePagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPostByViewsDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/get-post-by-views';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPostByCategorySlug(
    params: {
      /** requestBody */
      body?: PostPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPostByCategorySlugDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/get-post-by-category-slug';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPaged(
    params: {
      /** requestBody */
      body?: PostPagedInputDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<BasePagedResultDtoPostPostDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/get-paged';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static create(
    params: {
      /** requestBody */
      body?: PostDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPostDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/create';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static createOrUpdate(
    params: {
      /** requestBody */
      body?: PostDto;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPostDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/create-or-update';

      const configs: IRequestConfig = getConfigs('post', 'application/json', url, options);

      let data = params.body;

      configs.data = data;

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static updateLike(
    params: {
      /**  */
      slug: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoInteger> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/update-like/{slug}';
      url = url.replace('{slug}', params['slug'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static publish(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoBoolean> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/publish/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getPostBySlug(
    params: {
      /**  */
      slug: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPostBySlugDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/get-post-by-slug/{slug}';
      url = url.replace('{slug}', params['slug'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getById(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<PostDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/get-by-id/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
  /**
   *
   */
  static getByIdCommonResult(
    params: {
      /**  */
      id: string;
    } = {} as any,
    options: IRequestOptions = {}
  ): Promise<CommonResultDtoPostDto> {
    return new Promise((resolve, reject) => {
      let url = basePath + '/api/post/post/get-by-id-common-result/{id}';
      url = url.replace('{id}', params['id'] + '');

      const configs: IRequestConfig = getConfigs('get', 'application/json', url, options);

      axios(configs, resolve, reject);
    });
  }
}
