<script>
export default {
  onLaunch: function () {
    console.log('App Launch');
  },
  onShow: function () {
    console.log('App Show');
  },
  onHide: function () {
    console.log('App Hide');
  }
};
</script>

<style lang="scss">
@import './styles/index.scss';
@import 'sard-uniapp/index.scss';

page,
.sar-portal {
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans', 'Liberation Sans', Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji',
    'Segoe UI Symbol', 'Noto Color Emoji', monospace;
  font-size: var(--sar-text-base);
  color: var(--sar-body-color);
  -webkit-tap-highlight-color: transparent;
}
</style>
