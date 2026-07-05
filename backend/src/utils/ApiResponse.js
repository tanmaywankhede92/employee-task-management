class ApiResponse {
  static success(res, data = null, message = 'Success', statusCode = 200) {
    return res.status(statusCode).json({
      success: true,
      message,
      data
    });
  }

  static paginated(res, items, total, page, limit, message = 'Success') {
    return res.status(200).json({
      success: true,
      message,
      data: {
        items,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    });
  }

  static created(res, data = null, message = 'Created successfully') {
    return ApiResponse.success(res, data, message, 201);
  }

  static noContent(res, message = 'Deleted successfully') {
    return ApiResponse.success(res, null, message, 200);
  }
}

module.exports = ApiResponse;
