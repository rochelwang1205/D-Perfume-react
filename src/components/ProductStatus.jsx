/** 商品載入中或載入失敗時顯示的內容。 */
const ProductStatus = ({ status }) => (
  <div className="container text-center py-5">
    {status === 'loading' ? (
      <div className="spinner-border" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    ) : (
      <div role="alert">
        <p>商品載入失敗，請稍後再試。</p>
        <button type="button" className="btn btn-outline-dark" onClick={() => window.location.reload()}>
          重新載入
        </button>
      </div>
    )}
  </div>
)

export default ProductStatus
